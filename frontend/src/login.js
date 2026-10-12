/**
 * Login Page Script
 */

import { api } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    // If already authenticated, redirect to main app
    if (api.isAuthenticated()) {
        window.location.href = '/';
        return;
    }

    const form = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        try {
            await api.login(username, password);
            await offerToSavePassword(username, password);
            window.location.href = '/';
        } catch (error) {
            errorMsg.textContent = error.message;
            errorMsg.style.display = 'block';
        }
    });
});

/**
 * The form never really submits (fetch + redirect), so password managers
 * can miss the login. Where the Credential Management API exists
 * (Chrome/Edge), hand the browser the credential explicitly. Never blocks the
 * redirect for long and never fails the login.
 */
async function offerToSavePassword(username, password) {
    if (!window.PasswordCredential || !navigator.credentials?.store) return;
    try {
        const credential = new PasswordCredential({ id: username, password, name: username });
        await Promise.race([
            navigator.credentials.store(credential),
            new Promise(resolve => setTimeout(resolve, 2000))
        ]);
    } catch (e) {
        console.warn('[Login] Could not offer to save the password:', e);
    }
}
