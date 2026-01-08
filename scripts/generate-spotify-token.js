/* eslint-disable @typescript-eslint/no-require-imports */
const https = require('https');
const readline = require('readline');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env
const envPath = path.resolve(__dirname, '../.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
        envVars[key.trim()] = value.trim();
    }
});

const CLIENT_ID = envVars.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = envVars.SPOTIFY_CLIENT_SECRET;
const REDIRECT_URI = 'http://localhost:3000/api/spotify/callback';

if (!CLIENT_ID || !CLIENT_SECRET) {
    console.error('Error: SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET not found in .env');
    process.exit(1);
}

const SCOPES = [
    'user-read-currently-playing',
    'user-read-recently-played',
    'user-read-playback-state',
    'user-top-read',
    'user-modify-playback-state',
    'streaming',
    'user-read-email',
    'user-read-private'
].join(' ');

const authUrl = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=code&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}`;

console.log('\n=== Spotify Token Generator ===\n');
console.log('1. Go to your Spotify Developer Dashboard (https://developer.spotify.com/dashboard)');
console.log('2. Select your app and go to "Edit Settings"');
console.log(`3. Ensure "${REDIRECT_URI}" is in the "Redirect URIs" list. Add it if missing and Save.`);
console.log('\n4. Visit this URL to authorize your app:\n');
console.log(authUrl);
console.log('\n5. After authorizing, you will be redirected to a URL like:');
console.log(`   ${REDIRECT_URI}?code=NApCCg...`);
console.log('\n6. Copy the "code" parameter value from the URL and paste it below:');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('\nEnter Authorization Code: ', (code) => {
    if (!code) {
        console.error('No code provided.');
        rl.close();
        return;
    }

    const authOptions = {
        hostname: 'accounts.spotify.com',
        path: '/api/token',
        method: 'POST',
        headers: {
            'Authorization': 'Basic ' + Buffer.from(CLIENT_ID + ':' + CLIENT_SECRET).toString('base64'),
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    };

    const req = https.request(authOptions, (res) => {
        let data = '';

        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            const json = JSON.parse(data);
            if (json.error) {
                console.error('Error exchanging code for token:', json);
            } else {
                console.log('\n=== SUCCESS! ===\n');
                console.log('New Refresh Token:');
                console.log(json.refresh_token);
                console.log('\nUpdate your .env file with this new token:');
                console.log(`SPOTIFY_REFRESH_TOKEN=${json.refresh_token}`);
            }
            rl.close();
        });
    });

    req.on('error', (e) => {
        console.error('Request error:', e);
        rl.close();
    });

    req.write(`grant_type=authorization_code&code=${code}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}`);
    req.end();
});
