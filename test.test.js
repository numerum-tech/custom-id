var customId = require("./index");

describe("customId", () => {
    describe("return type", () => {
        it("returns a string when given name, email, randomLength, lowerCase", () => {
            const result = customId({
                name: "Masud Rana",
                email: "masudrana@gmail.com",
                randomLength: 2,
                lowerCase: true
            });
            expect(typeof result).toBe("string");
        });

        it("returns a string for empty object (default 8-char ID)", () => {
            const result = customId({});
            expect(typeof result).toBe("string");
            expect(result).toHaveLength(8);
        });

        it("returns a string when uniqueId is passed (backward compat)", () => {
            const result = customId({ uniqueId: 12345 });
            expect(typeof result).toBe("string");
            expect(result.length).toBeGreaterThan(0);
        });
    });

    describe("argument validation", () => {
        it("throws when called with undefined", () => {
            expect(() => customId(undefined)).toThrow(/expects an object/);
        });
    });

    describe("prefix and suffix", () => {
        it("prepends prefix when prefix is set", () => {
            const result = customId({
                name: "Numerum Tech",
                email: "numerum@gmail.com",
                prefix: "PRFX"
            });
            expect(typeof result).toBe("string");
            expect(result).toMatch(/^PRFX/);
        });

        it("appends suffix when sufix is set", () => {
            const result = customId({
                name: "Numerum Tech",
                email: "numerum@gmail.com",
                sufix: "SFX"
            });
            expect(typeof result).toBe("string");
            expect(result).toMatch(/SFX$/);
        });

        it("applies both prefix and suffix when both are set", () => {
            const result = customId({
                prefix: "INV",
                sufix: "END",
                randomLength: 2
            });
            expect(result).toMatch(/^INV/);
            expect(result).toMatch(/END$/);
        });
    });

    describe("randomLength", () => {
        it("produces 8 chars (4 segments × 2) when randomLength is 2 (default)", () => {
            const result = customId({});
            expect(result).toHaveLength(8);
        });

        it("produces 16 chars (4 segments × 4) when randomLength is 4", () => {
            const result = customId({ randomLength: 4 });
            expect(result).toHaveLength(16);
        });

        it("produces 12 chars (4 segments × 3) when randomLength is 3", () => {
            const result = customId({ randomLength: 3 });
            expect(result).toHaveLength(12);
        });
    });

    describe("lowerCase", () => {
        it("returns lowercase when lowerCase is true", () => {
            const result = customId({
                randomLength: 2,
                lowerCase: true
            });
            expect(result).toBe(result.toLowerCase());
            expect(result).toMatch(/^[a-z0-9]+$/);
        });

        it("returns uppercase when lowerCase is false or omitted", () => {
            const result = customId({ randomLength: 2 });
            expect(result).toBe(result.toUpperCase());
        });
    });

    describe("segment order and format", () => {
        it("default order: firstId (digits) + name + lastId (digits) + email (letters)", () => {
            const result = customId({ randomLength: 2 });
            expect(result).toMatch(/^[0-9]{2}[A-Z]{2}[0-9]{2}[A-Z]{2}$/);
        });

        it("alphaFirst: starts with letter segment (name first)", () => {
            const result = customId({
                name: "Numerum Tech",
                email: "numerum@gmail.com",
                alphaFirst: true
            });
            expect(result).toMatch(/^[a-zA-Z]/);
        });
    });

    describe("name and email options", () => {
        it("returns string with name only (no email)", () => {
            const result = customId({ name: "Jane" });
            expect(typeof result).toBe("string");
            expect(result.length).toBeGreaterThan(0);
        });

        it("returns string with email only (no name)", () => {
            const result = customId({ email: "jane@acme.com" });
            expect(typeof result).toBe("string");
            expect(result.length).toBeGreaterThan(0);
        });

        it("does not throw when name sanitizes to empty (e.g. only special chars)", () => {
            const result = customId({ name: "!!!", randomLength: 2 });
            expect(typeof result).toBe("string");
            expect(result.length).toBeGreaterThan(0);
        });

        it("does not throw when email sanitizes to empty", () => {
            const result = customId({ email: "@.", randomLength: 2 });
            expect(typeof result).toBe("string");
            expect(result.length).toBeGreaterThan(0);
        });
    });

    describe("prefix + randomLength", () => {
        it("prefix length is not counted in segment length", () => {
            const result = customId({ prefix: "INV", randomLength: 3 });
            expect(result).toMatch(/^INV/);
            expect(result.length).toBe(3 + 12);
        });
    });
});
