/**
 * Options for customId. All fields are optional.
 */
export interface CustomIdOptions {
    /** Name used to derive characters for the name segment (sanitized to alphanumeric). */
    name?: string;
    /** Email used to derive characters for the email segment (sanitized to alphanumeric). */
    email?: string;
    /** Length of each of the four segments (default 2). Total random length = 4 * randomLength. */
    randomLength?: number;
    /** Return the ID in lowercase (default: uppercase). */
    lowerCase?: boolean;
    /** Prefix prepended to the generated ID. */
    prefix?: string;
    /** Suffix appended to the generated ID (option key is "sufix" for backward compatibility). */
    sufix?: string;
    /** If true, segment order is name + firstId + email + lastId; otherwise firstId + name + lastId + email. */
    alphaFirst?: boolean;
    /** Accepted for backward compatibility; no longer used (entropy comes from CSPRNG). */
    uniqueId?: number;
}

/**
 * Generates a human-friendly, CSPRNG-based unique ID string.
 * @param options - Configuration object (can be empty for default 8-char ID).
 * @returns The generated ID string.
 */
declare function customId(options: CustomIdOptions): string;

export default customId;
