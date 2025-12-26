# Epic FHIR Public Keys

This repository contains the public RSA keys for Epic FHIR API authentication.

## Public Keys

### Non-Production (Sandbox/Testing)
- **File**: `non_production_public_key.pem`
- **Use**: Epic Sandbox environment (http://fhir.epic.com)
- **JWK Set URL**: `http://fhir.epic.com`

### Production
- **File**: `production_public_key.pem`
- **Use**: Epic Production environment (https://fhir.epic.com)
- **JWK Set URL**: `https://fhir.epic.com`

## How to Use

### 1. Upload to Epic App Orchard

For each environment (Non-Production and Production):

1. Log in to [Epic App Orchard](https://apporchard.epic.com/)
2. Navigate to your application settings
3. Find the **JWK Set URL** or **Public Key** upload section
4. Upload the corresponding public key:
   - For Non-Production: Upload `non_production_public_key.pem`
   - For Production: Upload `production_public_key.pem`

### 2. Configure Your Application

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

- `non_production_public_key.pem` - Public key for Non-Production/Sandbox
- `production_public_key.pem` - Public key for Production
- `README.md` - This documentation file

## Related Documentation

- [Epic FHIR Documentation](https://fhir.epic.com/)
- [Epic App Orchard](https://apporchard.epic.com/)
- [Backend Services Authorization Guide](https://fhir.epic.com/Documentation?docId=oauth2&section=BackendOAuth2Guide)

