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
        .whatsapp-btn {
          background-color: #25d366 !important;
          background-image: linear-gradient(#25d366, #25d366) !important;
          color: #ffffff !important;
        }
        .site-btn {
          background-color: #ffffff !important;
          background-image: linear-gradient(#ffffff, #ffffff) !important;
          color: #101013 !important;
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
      [data-ogsc] .whatsapp-btn,
      [data-ogsb] .whatsapp-btn {
        background-color: #25d366 !important;
        color: #ffffff !important;
      }
      [data-ogsc] .site-btn,
      [data-ogsb] .site-btn {
        background-color: #ffffff !important;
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
        <div style="font-size: 12px; color: #666660; line-height: 1.5; margin-bottom: 24px">
          Alternative link: <a href="${closedLink}" target="_blank" style="color: #ff4d1c; font-weight: 700; text-decoration: underline">Google Play Web Opt-In &rarr;</a>
        </div>

        <!-- Contact Founder Section with Dedicated Icon Buttons -->
        <div style="padding-top: 18px; border-top: 2px dashed #e2e2dc">
          <div
            class="dark-text"
            style="
              font-family: monospace, 'Courier New', Courier;
              font-size: 11px;
              font-weight: 800;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              color: #101013;
              margin-bottom: 12px;
            "
          >
            CONTACT FOUNDER DIRECTLY:
          </div>

          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding: 0 6px 0 0; width: 50%; vertical-align: top">
                <a
                  class="whatsapp-btn"
                  href="https://wa.me/8801400788738"
                  target="_blank"
                  style="
                    background-color: #25d366;
                    background-image: linear-gradient(#25d366, #25d366);
                    color: #ffffff;
                    display: block;
                    padding: 11px 12px;
                    text-decoration: none;
                    border: 2px solid #101013;
                    box-shadow: 3px 3px 0 #101013;
                    text-align: center;
                    font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                  "
                >
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto">
                    <tr>
                      <td style="vertical-align: middle; padding-right: 8px; line-height: 0">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.17L2 22l4.98-1.408A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm5.412 14.364c-.227.636-1.136 1.182-1.818 1.273-.473.064-1.091.09-3.182-.773-2.664-1.109-4.382-3.818-4.518-4-.136-.182-1.073-1.427-1.073-2.718s.673-1.927.918-2.182c.245-.255.536-.318.718-.318.182 0 .364.009.518.018.164.009.382-.064.6.455.227.536.773 1.891.845 2.027.073.136.118.3.027.473-.09.182-.136.3-.273.455-.136.155-.291.345-.418.464-.136.127-.282.264-.118.536.164.273.727 1.2 1.564 1.945 1.073.955 1.982 1.255 2.255 1.4.273.145.436.127.6-.064.164-.191.7-.818.891-1.1.182-.273.373-.227.627-.136.255.09 1.609.764 1.891.909.282.145.473.218.545.336.073.118.073.682-.155 1.318z"
                            fill="#ffffff"
                          />
                        </svg>
                      </td>
                      <td style="vertical-align: middle; text-align: left; white-space: nowrap">
                        <span style="color: #ffffff; font-weight: 800; font-size: 13px; letter-spacing: 0.3px">
                          WhatsApp
                        </span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
              <td style="padding: 0 0 0 6px; width: 50%; vertical-align: top">
                <a
                  class="site-btn"
                  href="https://rymthos.dev"
                  target="_blank"
                  style="
                    background-color: #ffffff;
                    background-image: linear-gradient(#ffffff, #ffffff);
                    color: #101013;
                    display: block;
                    padding: 11px 12px;
                    text-decoration: none;
                    border: 2px solid #101013;
                    box-shadow: 3px 3px 0 #101013;
                    text-align: center;
                    font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                  "
                >
                  <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto">
                    <tr>
                      <td style="vertical-align: middle; padding-right: 8px; line-height: 0">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#101013"
                          stroke-width="2.3"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          style="display: block"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                      </td>
                      <td style="vertical-align: middle; text-align: left; white-space: nowrap">
                        <span class="dark-text" style="color: #101013; font-weight: 800; font-size: 13px; letter-spacing: 0.3px">
                          rymthos.dev &rarr;
                        </span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
            </tr>
          </table>
        </div>
      </div>

      <!-- Footer with Founder Contacts -->
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse">
        <tr>
          <td style="padding: 18px 20px 10px; color: #777770; font-size: 12px; line-height: 1.6">
            JazakAllahu Khairan,<br />
            <b style="color: #101013">Md. Billal Hossain</b> &mdash; Founder &amp; Principal Engineer,
            <a href="https://rymthos.dev" target="_blank" style="color: #101013; font-weight: 800; text-decoration: none">Rymthos Dev</a>
            (<a href="https://rymthos.dev" target="_blank" style="color: #ff4d1c; text-decoration: underline; font-weight: 700">rymthos.dev</a>)
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}
