export const getEmailTemplate = (content: string, buttonText?: string, buttonUrl?: string) => {
  return `
    <!DOCTYPE html>
    <html>
      <body style="background-color: #020617; margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #0f172a; border: 1px solid #1e293b; border-radius: 16px; overflow: hidden; margin-top: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
          
          <div style="background-color: #1e293b; padding: 30px; text-align: center; border-bottom: 1px solid #334155;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: -0.5px;">fahad.email</h1>
            <p style="color: #94a3b8; margin: 5px 0 0 0; font-size: 14px;">Stay ahead of the curve.</p>
          </div>

          <div style="padding: 40px 30px; color: #e2e8f0; font-size: 16px; line-height: 1.6;">
            ${content}
            
            ${buttonText && buttonUrl ? `
              <div style="text-align: center; margin-top: 30px;">
                <a href="${buttonUrl}" style="background-color: #2563eb; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; box-shadow: 0 0 15px rgba(37, 99, 235, 0.3);">
                  ${buttonText}
                </a>
              </div>
            ` : ''}
          </div>

          <div style="padding: 20px; text-align: center; background-color: #020617; border-top: 1px solid #1e293b;">
            <p style="color: #64748b; font-size: 12px; margin: 0;">Made with love from Sydney, Australia 🇦🇺</p>
            <div style="margin-top: 10px;">
              <a href="#" style="color: #475569; text-decoration: none; margin: 0 10px; font-size: 12px;">Twitter</a>
              <a href="#" style="color: #475569; text-decoration: none; margin: 0 10px; font-size: 12px;">LinkedIn</a>
            </div>
          </div>

        </div>
      </body>
    </html>
  `;
};