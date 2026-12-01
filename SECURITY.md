# Security Best Practices

## Important: API Key Management

### ✅ DO
- Store your Google Gemini API key in a `.env` file
- Add `.env` to `.gitignore` (already configured)
- Use environment variables for sensitive data

### ❌ DON'T
- Commit API keys to version control
- Expose API keys in client-side code
- Share `.env` files publicly

## Setup Instructions

1. **Create a `.env` file** in the project root:
   ```
   VITE_GOOGLE_API_KEY=your_actual_api_key_here
   ```

2. **Copy from `.env.example`** if it exists:
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env`** with your actual API key

4. **Never commit `.env`** - it's in `.gitignore`

## Environment Variables

All API keys and sensitive configuration should use the `VITE_` prefix in Vite:

- `VITE_GOOGLE_API_KEY` - Google Gemini API key

These variables are injected at build time and are safe to use in the frontend.

## If You Suspect a Compromise

If your API key was ever exposed:

1. **Revoke the key** in Google Cloud Console
2. **Generate a new key**
3. **Update `.env` file** with the new key
4. **Redeploy the application**

## Additional Resources

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Google Cloud Security Best Practices](https://cloud.google.com/docs/authentication/application-default-credentials)
