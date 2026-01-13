const { google } = require('googleapis');
const { authorize } = require('./auth');

/**
 * Sends an email using the Gmail API.
 *
 * @param {google.auth.OAuth2} auth An authorized OAuth2 client.
 * @param {Object} options Email options (to, subject, body).
 */
async function sendEmail(auth, { to, subject, body }) {
    const gmail = google.gmail({ version: 'v1', auth });

    // Create the email content
    const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString('base64')}?=`;
    const messageParts = [
        `To: ${to}`,
        'Content-Type: text/html; charset=utf-8',
        'MIME-Version: 1.0',
        `Subject: ${utf8Subject}`,
        '',
        body,
    ];
    const message = messageParts.join('\n');

    // The body needs to be base64url encoded.
    const encodedMessage = Buffer.from(message)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

    try {
        const res = await gmail.users.messages.send({
            userId: 'me',
            requestBody: {
                raw: encodedMessage,
            },
        });
        console.log('Email sent:', res.data);
        return res.data;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
}

async function main() {
    try {
        const auth = await authorize();

        // Example usage
        await sendEmail(auth, {
            to: 'ishan086@gmail.com', // CHANGE THIS
            subject: 'Hello from Node.js Gmail API',
            body: '<h1>Test Email</h1><p>This email was sent using the Gmail API from a Node.js app!</p>',
        });
    } catch (error) {
        console.error('Application error:', error.message);
    }
}

main();
