const crypto = require('crypto');
const fs = require('fs');

function pemToJwk(pemContent, keyId) {
    // Remove PEM headers and decode base64
    const pemHeader = '-----BEGIN PUBLIC KEY-----';
    const pemFooter = '-----END PUBLIC KEY-----';
    const pemContents = pemContent
        .replace(pemHeader, '')
        .replace(pemFooter, '')
        .replace(/\s/g, '');
    
    const binaryDer = Buffer.from(pemContents, 'base64');
    
    // Import the key
    const publicKey = crypto.createPublicKey({
        key: binaryDer,
        format: 'der',
        type: 'spki'
    });
    
    // Export as JWK
    const jwk = publicKey.export({ format: 'jwk' });
    
    // Add required fields for Epic
    jwk.kid = keyId;
    jwk.alg = 'RS384';
    jwk.use = 'sig';
    
    return jwk;
}

function createJwkSet(jwks) {
    return {
        keys: jwks
    };
}

// Read PEM files
const nonProdPem = fs.readFileSync('non_production_public_key.pem', 'utf8');
const prodPem = fs.readFileSync('production_public_key.pem', 'utf8');

// Convert to JWK
const nonProdJwk = pemToJwk(nonProdPem, 'non-production-key-1');
const prodJwk = pemToJwk(prodPem, 'production-key-1');

// Create JWK Sets
const nonProdJwkSet = createJwkSet([nonProdJwk]);
const prodJwkSet = createJwkSet([prodJwk]);

// Write JWK Set files
fs.writeFileSync('non_production_jwks.json', JSON.stringify(nonProdJwkSet, null, 2));
fs.writeFileSync('production_jwks.json', JSON.stringify(prodJwkSet, null, 2));

console.log('✅ Created non_production_jwks.json');
console.log('✅ Created production_jwks.json');
console.log('\nNon-Production JWK:');
console.log(JSON.stringify(nonProdJwkSet, null, 2));
console.log('\nProduction JWK:');
console.log(JSON.stringify(prodJwkSet, null, 2));

