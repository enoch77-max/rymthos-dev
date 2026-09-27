// Rymthos Dev — Branded Minimal HTML Email Generator for App Beta Testers
// Matches the exact Neo-Brutalist design language of the Rymthos Dev Portfolio site.
// Hardened against Dark Mode auto-conversion across Apple Mail, Gmail, and Outlook.

export interface TesterEmailOptions {
  testerName: string;
  testerEmail: string;
  appName?: string;
  internalTestLink?: string;
  closedTestLink?: string;
  playstoreLink?: string;
  personalizedNote?: string;
}

function escapeHtml(str: string): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function generateTesterEmailHtml(opts: TesterEmailOptions): string {
  const safeName = opts.testerName ? escapeHtml(opts.testerName) : '';
  const greetingSuffix = safeName ? ', ' + safeName : '';
  const safeAppName = escapeHtml(opts.appName || 'Salah Companion');
  const playstoreLink = opts.playstoreLink || 'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion';
  const closedLink = opts.closedTestLink || 'https://play.google.com/apps/testing/com.rymthos.salahcompanion';
  const safeNote = opts.personalizedNote
    ? escapeHtml(opts.personalizedNote)
    : 'Please help us test <b>' + safeAppName + '</b> on Android. Google Play requires 12 testers to keep the app installed for <b>14 continuous days</b> to approve our release.';

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeAppName} — Google Play Testing Invitation</title>
    <!-- Prevent Dark Mode Auto-Conversion Across Email Clients -->
    <meta name="color-scheme" content="light only" />
    <meta name="supported-color-schemes" content="light" />
    <style>
      :root {
        color-scheme: light only;
        supported-color-schemes: light;
      }
      /* Prevent Apple Mail & iOS Mail from auto-inverting colors */
      @media (prefers-color-scheme: dark) {
        body,
        .body-bg {
          background-color: #f4f4f0 !important;
          background-image: linear-gradient(#f4f4f0, #f4f4f0) !important;
          color: #101013 !important;
        }
        .main-card {
          background-color: #ffffff !important;
          background-image: linear-gradient(#ffffff, #ffffff) !important;
          color: #101013 !important;
        }
        .header-bar {
          background-color: #101013 !important;
          background-image: linear-gradient(#101013, #101013) !important;
          color: #f4f4f0 !important;
        }
        .cta-btn {
          background-color: #b8e62e !important;
          background-image: linear-gradient(#b8e62e, #b8e62e) !important;
          color: #101013 !important;
        }
        .checklist-box {
          background-color: #fafaf7 !important;
          background-image: linear-gradient(#fafaf7, #fafaf7) !important;
          color: #2b2b28 !important;
        }
        .dark-text {
          color: #101013 !important;
        }
      }
      /* Prevent Outlook & WebKit auto-inversion */
      [data-ogsc] body,
      [data-ogsb] body,
      [data-ogsc] .body-bg,
      [data-ogsb] .body-bg {
        background-color: #f4f4f0 !important;
        color: #101013 !important;
      }
      [data-ogsc] .main-card,
      [data-ogsb] .main-card {
        background-color: #ffffff !important;
        color: #101013 !important;
      }
      [data-ogsc] .header-bar,
      [data-ogsb] .header-bar {
        background-color: #101013 !important;
      }
      [data-ogsc] .cta-btn,
      [data-ogsb] .cta-btn {
        background-color: #b8e62e !important;
        color: #101013 !important;
      }
      [data-ogsc] .dark-text {
        color: #101013 !important;
      }
    </style>
  </head>
  <body
    class="body-bg"
    style="
      margin: 0;
      padding: 0;
      background-color: #f4f4f0;
      background-image: linear-gradient(#f4f4f0, #f4f4f0);
      font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      color: #101013;
    "
  >
    <div style="max-width: 520px; margin: 32px auto; padding: 0 14px">
      <!-- Top Brand Header Bar -->
      <table
        class="header-bar"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="
          background-color: #101013;
          background-image: linear-gradient(#101013, #101013);
          border-collapse: collapse;
        "
      >
        <tr>
          <td style="padding: 16px 22px">
            <span style="color: #f4f4f0; font-weight: 800; letter-spacing: 2px; font-size: 16px"
              >RYMTHOS</span
            >
            <span
              style="
                color: #ff4d1c;
                font-weight: 800;
                font-size: 10px;
                vertical-align: top;
                margin-left: 2px;
              "
              >&reg;DEV</span
            >
          </td>
        </tr>
      </table>

      <!-- Main Brutalist Container -->
      <div
        class="main-card"
        style="
          background-color: #ffffff;
          background-image: linear-gradient(#ffffff, #ffffff);
          border: 2px solid #101013;
          border-top: 0;
          padding: 28px 24px;
          box-shadow: 5px 5px 0 #101013;
        "
      >
        <!-- Headline with Assalamu Alaikum -->
        <h1
          class="dark-text"
          style="
            margin: 0 0 12px;
            color: #101013;
            font-size: 22px;
            line-height: 1.25;
            font-weight: 800;
            letter-spacing: -0.5px;
          "
        >
          Assalamu Alaikum${greetingSuffix}
        </h1>

        <p class="dark-text" style="color: #2b2b28; font-size: 15px; line-height: 1.6; margin: 0 0 22px">
          ${safeNote}
        </p>

        <!-- Primary Action Button: Direct to Google Play Store -->
        <div style="margin: 22px 0">
          <a
            class="cta-btn"
            href="${playstoreLink}"
            target="_blank"
            style="
              background-color: #b8e62e;
              background-image: linear-gradient(#b8e62e, #b8e62e);
              color: #101013;
              display: block;
              padding: 16px 20px;
              text-decoration: none;
              border: 2px solid #101013;
              box-shadow: 4px 4px 0 #ff4d1c;
              text-align: center;
              font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            "
          >
            <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto">
              <tr>
                <td style="vertical-align: middle; padding-right: 12px; line-height: 0">
                  <svg width="24" height="24" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: block">
                    <path d="M32.5 7.4C24.4 16 20 28.5 20 44.4v423.2c0 15.9 4.4 28.4 12.5 37l1.9 1.9 237-237V263L34.4 5.5l-1.9 1.9z" fill="#00E5FF"/>
                    <path d="M351.9 332.6l-80.5-80.5v-6.2l80.5-80.5 1.8 1 95.3 54.2c27.2 15.5 27.2 40.8 0 56.3l-95.3 54.2-1.8 1.5z" fill="#FFD600"/>
                    <path d="M271.4 252.1L34.4 489.1c8.9 9.4 23.6 10.6 40.2 1.2l277.3-157.7-80.5-80.5z" fill="#FF3D00"/>
                    <path d="M271.4 252.1l80.5-80.5L74.6 13.9C58 4.5 43.3 5.7 34.4 15.1L271.4 252.1z" fill="#00C853"/>
                  </svg>
                </td>
                <td style="vertical-align: middle; text-align: left">
                  <div class="dark-text" style="color: #101013; font-weight: 900; font-size: 15px; letter-spacing: 0.5px; text-transform: uppercase; line-height: 1">
                    INSTALL ON GOOGLE PLAY
                  </div>
                </td>
              </tr>
            </table>
          </a>
        </div>

        <!-- Testing Checklist -->
        <div
          class="checklist-box"
          style="
            background-color: #fafaf7;
            background-image: linear-gradient(#fafaf7, #fafaf7);
            border-left: 3px solid #ff4d1c;
            padding: 14px 16px;
            margin: 22px 0 18px;
            font-size: 13px;
            line-height: 1.6;
            color: #2b2b28;
          "
        >
          <b>How to help:</b><br />
          1. Tap the button above &rarr; tap <b>Install</b> on Google Play.<br />
          2. <b>Keep the app installed for 14 continuous days</b> (open it occasionally to test).
        </div>

        <!-- Minimal Alternative Link -->
        <div style="font-size: 12px; color: #666660; line-height: 1.5; margin-top: 16px">
          Alternative link: <a href="${closedLink}" target="_blank" style="color: #ff4d1c; font-weight: 700; text-decoration: underline">Google Play Web Opt-In &rarr;</a>
        </div>
      </div>

      <!-- Footer with Founder Contacts -->
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse">
        <tr>
          <td style="padding: 18px 20px 10px; color: #777770; font-size: 12px; line-height: 1.6">
            Need help? Message on
            <a
              href="https://wa.me/8801400788738"
              style="color: #ff4d1c; text-decoration: none; font-weight: 700"
              >WhatsApp (+880 1400 788738)</a
            >
            or reply directly to this email.<br /><br />
            JazakAllahu Khairan,<br />
            <b style="color: #101013">Md. Billal Hossain</b> &mdash; Rymthos Dev
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}
