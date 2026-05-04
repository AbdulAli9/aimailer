declare global {
  interface Window {
    Email: {
      send: (config: any) => Promise<string>;
    };
  }
}

export const sendEmail = async (
  host: string,
  port: string,
  user: string,
  pass: string,
  senderEmail: string,
  toEmail: string,
  subject: string,
  body: string
): Promise<boolean> => {
  if (!window.Email || !window.Email.send) {
    throw new Error('SMTP JS library failed to load.');
  }

  // Convert body to HTML since SMTP.js assumes HTML body by default
  const htmlBody = body.replace(/\n/g, '<br>');

  try {
    const message = await window.Email.send({
      Host: host,
      Username: user,
      Password: pass,
      To: toEmail,
      From: senderEmail,
      Subject: subject,
      Body: htmlBody,
      Port: parseInt(port)
    });

    if (message === 'OK') {
      return true;
    } else {
      throw new Error(message);
    }
  } catch (err: any) {
    throw new Error(err.toString());
  }
};
