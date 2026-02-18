export class CryptoService {
    private static ALGORITHM = 'AES-GCM';
    private static KEY_LENGTH = 256;
    private static ITERATIONS = 100000; // PBKDF2 iterations
    private static SALT_LENGTH = 16;
    private static IV_LENGTH = 12; // 96 bits for GCM

    /**
     * Derives a Master Key from a password using PBKDF2.
     * This key never leaves the client.
     */
    static async deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
        const enc = new TextEncoder();
        const keyMaterial = await window.crypto.subtle.importKey(
            'raw',
            enc.encode(password) as unknown as BufferSource,
            'PBKDF2',
            false,
            ['deriveBits', 'deriveKey']
        );

        return window.crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: salt as unknown as BufferSource,
                iterations: this.ITERATIONS,
                hash: 'SHA-256',
            },
            keyMaterial,
            { name: this.ALGORITHM, length: this.KEY_LENGTH },
            false, // Key cannot be extracted
            ['encrypt', 'decrypt']
        );
    }

    static generateSalt(): Uint8Array {
        return window.crypto.getRandomValues(new Uint8Array(this.SALT_LENGTH));
    }

    static generateIV(): Uint8Array {
        return window.crypto.getRandomValues(new Uint8Array(this.IV_LENGTH));
    }

    static async encrypt(plaintext: string, key: CryptoKey): Promise<{ ciphertext: string; iv: string }> {
        const enc = new TextEncoder();
        const iv = this.generateIV();

        const encryptedContent = await window.crypto.subtle.encrypt(
            {
                name: this.ALGORITHM,
                iv: iv as unknown as BufferSource,
            },
            key,
            enc.encode(plaintext) as unknown as BufferSource
        );

        return {
            ciphertext: this.arrayBufferToBase64(encryptedContent),
            iv: this.uint8ArrayToBase64(iv),
        };
    }

    static async decrypt(ciphertext: string, iv: string, key: CryptoKey): Promise<string> {
        const dec = new TextDecoder();
        const encryptedData = this.base64ToArrayBuffer(ciphertext);
        const ivData = this.base64ToUint8Array(iv);

        const decryptedContent = await window.crypto.subtle.decrypt(
            {
                name: this.ALGORITHM,
                iv: ivData as unknown as BufferSource,
            },
            key,
            encryptedData as unknown as BufferSource
        );

        return dec.decode(decryptedContent);
    }

    // Utilities
    static uint8ArrayToBase64(buffer: Uint8Array): string {
        return btoa(String.fromCharCode(...buffer));
    }

    static base64ToUint8Array(base64: string): Uint8Array {
        return new Uint8Array(
            atob(base64)
                .split('')
                .map((c) => c.charCodeAt(0))
        );
    }

    static arrayBufferToBase64(buffer: ArrayBuffer): string {
        return this.uint8ArrayToBase64(new Uint8Array(buffer));
    }

    static base64ToArrayBuffer(base64: string): ArrayBuffer {
        // Force return type to ArrayBuffer (fixing ArrayBufferLike mismatch)
        return this.base64ToUint8Array(base64).buffer as ArrayBuffer;
    }
}
