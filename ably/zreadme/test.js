const express = require('express');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');

const app = express();
const port = 4000;

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Handle POST requests to your specified route
app.post('/123456/business/3/campaigns/10/segments/1', async (req, res) => {
    console.log('Received data:', req.body);

    // Prepare the data you want to send to the webhook
    const webhookData = {
        ...req.body, // Passing all received data to webhook
        additionalData: 'This is some extra data!' // You can add more data if needed
    };

    try {
        // Sending data to the webhook
        const webhookResponse = await fetch('https://hook.us1.make.com/wo7lckj2t6rv9e37toftnyvvpw0k77mh', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(webhookData)
        });

        const responseJson = await webhookResponse.json();
        console.log('Webhook response:', responseJson);

        // Send a response back to the original client
        res.status(200).json({
            message: 'Data forwarded to webhook successfully!',
            webhookResponse: responseJson
        });
    } catch (error) {
        console.error('Error sending data to the webhook:', error);
        res.status(500).json({ message: 'Failed to send data to webhook' });
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
