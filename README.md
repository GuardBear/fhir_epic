# Epic FHIR Public Keys

This repository contains the public RSA keys for Epic FHIR API authentication in both PEM and JWK (JSON Web Key) formats.

## Files

### Non-Production (Sandbox/Testing)
- **PEM Format**: `non_production_public_key.pem`
- **JWK Set**: `non_production_jwks.json`
- **Use**: Epic Sandbox environment
- **JWK Set URL**: You need to host `non_production_jwks.json` at a publicly accessible HTTPS URL

### Production
- **PEM Format**: `production_public_key.pem`
- **JWK Set**: `production_jwks.json`
- **Use**: Epic Production environment
- **JWK Set URL**: You need to host `production_jwks.json` at a publicly accessible HTTPS URL

## How to Use

### 1. Host the JWK Set Files

Epic requires a **JWK Set URL** - a publicly accessible HTTPS endpoint that serves your JWK Set JSON file.

**Options for hosting:**

#### Option A: GitHub Pages (Recommended for testing)
1. Enable GitHub Pages for this repository
2. Your JWK Set URLs will be:
   - Non-Production: `https://guardbear.github.io/fhir_epic/non_production_jwks.json`
   - Production: `https://guardbear.github.io/fhir_epic/production_jwks.json`

#### Option B: Your own web server
1. Upload the JWK Set files to your web server
2. Ensure they're accessible via HTTPS
3. Set appropriate CORS headers if needed

### 2. Configure Epic App Orchard

For each environment (Non-Production and Production):

1. Log in to [Epic App Orchard](https://apporchard.epic.com/)
2. Navigate to your application settings
3. Find the **JWK Set URL** field
4. Enter the URL where your JWK Set is hosted:
   - For Non-Production: Enter your `non_production_jwks.json` URL (e.g., `http://fhir.epic.com`)
   - For Production: Enter your `production_jwks.json` URL (e.g., `https://fhir.epic.com`)

### 3. Configure Your Application

In your application configuration, reference the appropriate private key:

**Non-Production Config** (`config.nonprod.json`):
```json
{
  "fhir_base_url": "https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4",
  "token_url": "https://fhir.epic.com/interconnect-fhir-oauth/oauth2/token",
  "client_id": "YOUR_NONPROD_CLIENT_ID",
  "private_key_path": "non_production_private_key.pem"
}
```

**Production Config** (`config.prod.json`):
```json
{
  "fhir_base_url": "https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4",
  "token_url": "https://fhir.epic.com/interconnect-fhir-oauth/oauth2/token",
  "client_id": "YOUR_PROD_CLIENT_ID",
  "private_key_path": "production_private_key.pem"
}
```

## JWK Set Format

The JWK Set files (`non_production_jwks.json` and `production_jwks.json`) contain your public keys in the format Epic expects:

```json
{
  "keys": [
    {
      "kty": "RSA",
      "n": "...",
      "e": "AQAB",
      "kid": "non-production-key-1",
      "alg": "RS384",
      "use": "sig"
    }
  ]
}
```

- `kty`: Key type (RSA)
- `n`: Modulus (base64url encoded)
- `e`: Exponent (base64url encoded)
- `kid`: Key ID for identification
- `alg`: Algorithm (RS384 for Epic)
- `use`: Key usage (sig for signature)

## Security Notes

⚠️ **IMPORTANT**: 
- **NEVER** commit private keys to this repository
- Private keys should remain secure on your application server
- Only public keys are safe to share and commit to version control
- Each environment (Non-Production and Production) uses a separate key pair for security isolation

## Key Information

- **Algorithm**: RSA
- **Key Size**: 2048 bits
- **Format**: PEM
- **Signature Algorithm**: RS384 (for JWT signing)

## Regenerating Keys

If you need to regenerate the keys:

```bash
# Non-Production
openssl genrsa -out non_production_private_key.pem 2048
openssl rsa -in non_production_private_key.pem -pubout -out non_production_public_key.pem

# Production
openssl genrsa -out production_private_key.pem 2048
openssl rsa -in production_private_key.pem -pubout -out production_public_key.pem
```

After regenerating, you must upload the new public keys to Epic App Orchard.

## Files in This Repository

- `non_production_public_key.pem` - Public key for Non-Production/Sandbox (PEM format)
- `non_production_jwks.json` - Public key for Non-Production/Sandbox (JWK Set format) **← Use this for Epic**
- `production_public_key.pem` - Public key for Production (PEM format)
- `production_jwks.json` - Public key for Production (JWK Set format) **← Use this for Epic**
- `convert_pem_to_jwk.js` - Script to convert PEM to JWK format
- `README.md` - This documentation file

## Related Documentation

- [Epic FHIR Documentation](https://fhir.epic.com/)
- [Epic App Orchard](https://apporchard.epic.com/)
- [Backend Services Authorization Guide](https://fhir.epic.com/Documentation?docId=oauth2&section=BackendOAuth2Guide)

