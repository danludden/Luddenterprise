# Hidden Oak Estates POA site setup

This is a static GitHub Pages site under `/poa/`. The public-facing pages are:

- `/poa/` — community home and resident login
- `/poa/rules.html` — HOA rules information outline
- `/poa/colleyville.html` — in-page embeds of City of Colleyville sources

## Authentication is intentionally not live until configured

The login interface is wired for Supabase Auth using email one-time codes and TOTP MFA. Google Authenticator, Microsoft Authenticator, and other standard TOTP apps can scan the enrollment QR code. The source currently contains placeholder Supabase settings; it does not collect or transmit credentials until a real project URL and anon key are configured.

1. Create a Supabase project for the association.
2. In Authentication > Providers, enable Email and configure email OTP delivery and the site's allowed redirect URL: `https://luddenterprise.com/poa/`.
3. In Authentication > URL Configuration, set the site URL to `https://luddenterprise.com` and add `https://luddenterprise.com/poa/` to allowed redirect URLs.
4. Configure email OTP templates and SMTP so messages reliably reach residents.
5. In Authentication > Settings, set the appropriate minimum AAL / MFA policy for the association. Decide whether TOTP is optional or required; the current UI offers TOTP enrollment and checks for a verified factor.
6. Replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_KEY` in the inline script in `index.html` with the project's public URL and anon/publishable key. Never put a service-role key in this public repository.
7. Add approved resident accounts/invitations. The sign-in flow uses `shouldCreateUser:false`, so arbitrary visitors cannot self-register through this form.
8. Test email OTP, authenticator enrollment, authenticator challenge, sign-out, and recovery with a non-admin test account.

## Important security / publishing notes

- GitHub Pages is static hosting. It cannot protect static HTML files or confidential documents. Do not put resident-only records, financial data, meeting packets, owner directories, or private documents in this public repository. A true private resident area needs authenticated database/storage policies or a separate protected application.
- Supabase Row Level Security and Storage policies must be configured before adding resident records or files. The anon key is public by design; authorization must be enforced by RLS, not by hiding the key.
- The current login page is an authentication front-end, not a finished HOA management system. No payment processing, dues ledger, work orders, resident directory, or board document repository has been connected.
- The HOA rules page deliberately uses a clearly labeled topic outline. It is not a statement of Hidden Oak Estates' adopted rules. Replace it with the recorded declaration, amendments, bylaws, and board-adopted policies before representing it as official.
- The Colleyville news page embeds official City of Colleyville web pages in iframes. The city may send frame-blocking headers; if so, the browser will display its blocked/blank frame behavior. That restriction is imposed by the source website and cannot be bypassed from this static site.
