import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(req: Request) {
  try {
    const { name, email, location, message, phone } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured in environment variables.');
      return NextResponse.json(
        { error: 'Email service is not configured on the server.' },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    
    // Primary receivers & CC
    const toEmails = process.env.CONTACT_RECEIVER_EMAILS 
      ? process.env.CONTACT_RECEIVER_EMAILS.split(',').map((e) => e.trim())
      : ['havenmconstruction@gmail.com', 'gus@havenmconstruction.com'];
      
    const ccEmails = process.env.CONTACT_CC_EMAILS
      ? process.env.CONTACT_CC_EMAILS.split(',').map((e) => e.trim())
      : ['wassay@compumaxllc.com'];

    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Haven M Construction <onboarding@resend.dev>';

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Project Inquiry · Haven M Construction</title>
      </head>
      <body style="margin: 0; padding: 24px 12px; background-color: #EDE9DF; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 620px; background-color: #F6F4EE; border-radius: 24px; overflow: hidden; box-shadow: 0 16px 40px rgba(20, 39, 28, 0.12); border: 1px solid rgba(42, 75, 60, 0.15);">
          
          <!-- Brand Header with Forest Gradient -->
          <tr>
            <td style="background: linear-gradient(135deg, #14271c 0%, #2a4b3c 55%, #1d3d2c 100%); padding: 36px 32px 30px 32px; text-align: left; position: relative;">
              <div style="font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.28em; color: #8FA882; margin-bottom: 8px;">
                New Website Lead
              </div>
              <h1 style="margin: 0; font-size: 26px; font-weight: 700; color: #F6F4EE; letter-spacing: -0.02em;">
                Haven M Construction
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #EDE9DF; opacity: 0.85;">
                Verona, New Jersey · Design-Build & Commercial General Contractor
              </p>
            </td>
          </tr>

          <!-- Terracotta & Sage Gradient Accent Line -->
          <tr>
            <td style="height: 4px; background: linear-gradient(90deg, #B5593A 0%, #9E4B28 45%, #8FA882 100%); line-height: 4px; font-size: 0;">
              &nbsp;
            </td>
          </tr>

          <!-- Main Content Body -->
          <tr>
            <td style="padding: 32px;">
              
              <!-- Quick Summary Card -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #ffffff; border-radius: 18px; border: 1px solid rgba(42, 75, 60, 0.1); margin-bottom: 24px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.03);">
                <tr>
                  <td style="padding: 20px 24px;">
                    <div style="font-family: monospace; font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.22em; color: #B5593A; margin-bottom: 12px;">
                      Client Information
                    </div>
                    
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="padding: 8px 0; font-size: 13px; color: #666; width: 130px; font-weight: 600;">Client Name:</td>
                        <td style="padding: 8px 0; font-size: 16px; color: #14271c; font-weight: 700;">${name}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 13px; color: #666; font-weight: 600;">Email:</td>
                        <td style="padding: 8px 0; font-size: 15px;">
                          <a href="mailto:${email}" style="color: #B5593A; font-weight: 600; text-decoration: none;">${email}</a>
                        </td>
                      </tr>
                      ${phone ? `
                      <tr>
                        <td style="padding: 8px 0; font-size: 13px; color: #666; font-weight: 600;">Phone:</td>
                        <td style="padding: 8px 0; font-size: 15px;">
                          <a href="tel:${phone}" style="color: #2a4b3c; font-weight: 600; text-decoration: none;">${phone}</a>
                        </td>
                      </tr>` : ''}
                      ${location ? `
                      <tr>
                        <td style="padding: 8px 0; font-size: 13px; color: #666; font-weight: 600;">Location:</td>
                        <td style="padding: 8px 0; font-size: 15px; color: #14271c; font-weight: 600;">
                          <span style="display: inline-block; background-color: rgba(143, 168, 130, 0.2); color: #1c3a2a; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;">
                            📍 ${location}
                          </span>
                        </td>
                      </tr>` : ''}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Project Message Box -->
              <div style="background-color: #ffffff; border-radius: 18px; border: 1px solid rgba(42, 75, 60, 0.1); padding: 22px 24px; box-shadow: 0 4px 16px rgba(0,0,0,0.03);">
                <div style="font-family: monospace; font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.22em; color: #B5593A; margin-bottom: 10px;">
                  Project Details / Message
                </div>
                <div style="font-size: 15px; line-height: 1.65; color: #14271c; white-space: pre-wrap; font-weight: 400; border-left: 3px solid #B5593A; padding-left: 14px; margin-top: 8px;">
${message}
                </div>
              </div>

              <!-- Action Button: Reply Directly -->
              <div style="text-align: center; margin-top: 28px;">
                <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #2a4b3c 0%, #14271c 100%); color: #F6F4EE; font-size: 14px; font-weight: 600; text-decoration: none; padding: 14px 28px; border-radius: 999px; box-shadow: 0 6px 18px rgba(20, 39, 28, 0.25);">
                  Reply Directly to ${name} &rarr;
                </a>
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #EDE9DF; padding: 22px 32px; border-top: 1px solid rgba(42, 75, 60, 0.1); text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #14271c; opacity: 0.75; font-family: monospace;">
                Haven M Construction · Verona, NJ 07044 · (201) 264-3506
              </p>
              <p style="margin: 6px 0 0 0; font-size: 11px; color: #888;">
                This lead was captured from your official website contact form.
              </p>
            </td>
          </tr>

        </table>
      </body>
      </html>
    `;

    // Attempt delivery with all recipients (To: havenmconstruction@gmail.com & gus@havenmconstruction.com, CC: wassay@compumaxllc.com)
    let sendResult = await resend.emails.send({
      from: fromEmail,
      to: toEmails,
      cc: ccEmails,
      replyTo: email,
      subject: `New Lead: ${name} · ${location || 'NJ Project'}`,
      html: htmlContent,
      text: `New Lead from Haven M Construction website:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nLocation: ${location || 'N/A'}\n\nMessage:\n${message}`,
    });

    // If Resend free testing sandbox rejects multi-recipient because domain is unverified, fallback to verified primary account
    if (sendResult.error && sendResult.error.message?.includes('only send testing emails to your own email address')) {
      console.warn('Resend testing sandbox active. Falling back to account primary email:', sendResult.error.message);
      sendResult = await resend.emails.send({
        from: fromEmail,
        to: ['havenmconstruction@gmail.com'],
        replyTo: email,
        subject: `New Lead: ${name} · ${location || 'NJ Project'}`,
        html: htmlContent,
        text: `New Lead from Haven M Construction website:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nLocation: ${location || 'N/A'}\n\nMessage:\n${message}`,
      });
    }

    if (sendResult.error) {
      console.error('Resend error:', sendResult.error);
      return NextResponse.json({ error: sendResult.error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, id: sendResult.data?.id });
  } catch (err: any) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { error: err.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
