import { NextResponse } from 'next/server';

const RECIPIENT_EMAIL = 'patelparth5133@gmail.com';

interface ContactPayload {
  name?: string;
  email?: string;
  inquiry?: string;
  budget?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const inquiry = (body.inquiry || 'General Inquiry').trim();
    const budget = (body.budget || 'Not specified').trim();
    const message = (body.message || '').trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, message: 'Please provide at least 10 characters detailing your request.' },
        { status: 400 }
      );
    }

    // Option 1: If RESEND_API_KEY is configured, send directly via Resend API
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `New Project Proposal from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Inquiry Category: ${inquiry}`,
            `Estimated Budget / Scope: ${budget}`,
            '',
            'Project Details:',
            message,
          ].join('\n'),
        }),
      });

      const resendData = await resendRes.json().catch(() => null);
      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              resendData?.message ||
              `Email provider error. Please email directly at ${RECIPIENT_EMAIL}.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: 'resend',
        message: `Thank you, ${name}! Your proposal has been sent directly to ${RECIPIENT_EMAIL}.`,
      });
    }

    // Option 2: Send via FormSubmit AJAX endpoint with strict response validation
    const origin =
      req.headers.get('origin') ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      'https://parth-portfolio-56.vercel.app';

    const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: `${origin}/`,
      },
      body: JSON.stringify({
        name,
        email,
        inquiry_category: inquiry,
        budget_scope: budget,
        message,
        _subject: `New Project Proposal from ${name}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: email,
      }),
    });

    const formSubmitData = (await formSubmitRes.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
    };

    const isSuccess =
      formSubmitRes.ok &&
      (formSubmitData.success === true || formSubmitData.success === 'true');

    if (!isSuccess) {
      const rawMessage = formSubmitData.message || '';
      const needsActivation = /activation|confirm|activate/i.test(rawMessage);

      return NextResponse.json(
        {
          ok: false,
          needsActivation,
          message: needsActivation
            ? `FormSubmit requires one-time activation! Please open ${RECIPIENT_EMAIL} (check Spam too) and click "Activate Form", then retry.`
            : rawMessage || `Unable to send automatically right now. Please email ${RECIPIENT_EMAIL}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: 'formsubmit',
      message: `Thank you, ${name}! Your project proposal has been sent to ${RECIPIENT_EMAIL}.`,
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      {
        ok: false,
        message: `Unable to send message right now. Please email directly at ${RECIPIENT_EMAIL}.`,
      },
      { status: 500 }
    );
  }
}
