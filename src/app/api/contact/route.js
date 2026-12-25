import nodemailer from 'nodemailer';

const inbox = 'miladjahedwork@gmail.com';
const submissions = [];

export async function POST(request) {
  const invalid = () => Response.json({ sent: false }, { status: 400 });
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return invalid();
  }

  if (Number(request.headers.get('content-length')) > 32768) return invalid();

  const body = await request.json().catch(() => null);
  const fields = [body?.name, body?.email, body?.message];
  if (fields.some((value) => typeof value !== 'string')) return invalid();

  const [name, email, message] = fields.map((value) => value.trim());
  if (
    !name || name.length > 80 || /[\r\n]/.test(name) ||
    !message || message.length > 4000 ||
    email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
  ) {
    return invalid();
  }

  const password = process.env.GMAIL_APP_PASSWORD;
  if (!password) return Response.json({ sent: false }, { status: 503 });

  const now = Date.now();
  while (submissions.length && now - submissions[0] >= 60000) {
    submissions.shift();
  }
  if (submissions.length >= 5) {
    return Response.json({ sent: false }, { status: 429 });
  }
  submissions.push(now);

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: inbox, pass: password },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  try {
    await transporter.sendMail({
      from: inbox,
      to: inbox,
      replyTo: { address: email },
      subject: 'New portfolio message',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return Response.json({ sent: true });
  } catch {
    return Response.json({ sent: false }, { status: 502 });
  }
}
