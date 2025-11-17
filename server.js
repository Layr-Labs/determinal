const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Proxy endpoint for EigenAI API
app.post('/api/chat/completions', async (req, res) => {
  try {
    const { apiKey, ...requestBody } = req.body;
    
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const response = await fetch('https://eigenai.eigencloud.xyz/v1/chat/completions', {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Streaming proxy endpoint for EigenAI API (SSE passthrough)
app.post('/api/chat/completions/stream', async (req, res) => {
  try {
    const { apiKey, ...requestBody } = req.body;

    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    // Ensure stream is enabled upstream
    const upstreamBody = { ...requestBody, stream: true };

    const upstreamResponse = await fetch('https://eigenai.eigencloud.xyz/v1/chat/completions', {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(upstreamBody)
    });

    if (!upstreamResponse.ok) {
      const text = await upstreamResponse.text().catch(() => '');
      throw new Error(`API request failed: ${upstreamResponse.status} ${upstreamResponse.statusText} ${text}`);
    }

    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders && res.flushHeaders();

    const readable = upstreamResponse.body;
    // Pipe upstream stream to client
    readable.on('data', (chunk) => {
      res.write(chunk);
    });
    readable.on('end', () => {
      res.end();
    });
    readable.on('error', (err) => {
      console.error('Upstream stream error:', err);
      // Send an SSE error event then close
      try { res.write(`event: error\ndata: ${JSON.stringify({ message: 'Upstream stream error' })}\n\n`); } catch (_) {}
      res.end();
    });

    // Handle client disconnect
    req.on('close', () => {
      try { readable.destroy(); } catch (_) {}
    });
  } catch (error) {
    console.error('Streaming proxy error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    } else {
      try { res.write(`event: error\ndata: ${JSON.stringify({ message: error.message })}\n\n`); } catch (_) {}
      res.end();
    }
  }
});

// Models listing endpoint
app.post('/api/models', async (req, res) => {
  try {
    const { apiKey } = req.body || {};
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const response = await fetch('https://eigenai.eigencloud.xyz/v1/models', {
      method: 'GET',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new Error(`Models request failed: ${response.status} ${response.statusText} ${text}`.trim());
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Models endpoint error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});
