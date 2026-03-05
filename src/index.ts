/**
 * TS Library - ฟังก์ชันที่เขียนด้วย TypeScript
 * ทดสอบว่า JavaScript consumer สามารถเรียกใช้ได้ (หลัง compile เป็น JS)
 */

// --- Interfaces ---

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}

export enum UserRole {
    Admin = "admin",
    Editor = "editor",
    Viewer = "viewer",
}

export interface PaginatedResult<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

// --- Functions ---

/**
 * สร้าง User object จากข้อมูลดิบ
 */
export function createUser(
    id: number,
    name: string,
    email: string,
    role: UserRole = UserRole.Viewer
): User {
    return { id, name, email, role };
}

/**
 * แบ่งข้อมูลเป็นหน้า (Pagination)
 */
export function paginate<T>(
    items: T[],
    page: number = 1,
    pageSize: number = 10
): PaginatedResult<T> {
    const total = items.length;
    const totalPages = Math.ceil(total / pageSize);
    const safePage = Math.max(1, Math.min(page, totalPages));
    const start = (safePage - 1) * pageSize;
    const data = items.slice(start, start + pageSize);

    return {
        data,
        total,
        page: safePage,
        pageSize,
        totalPages,
    };
}

/**
 * ตรวจสอบความถูกต้องของอีเมล
 */
export function validateEmail(email: string): ValidationResult {
    const errors: string[] = [];

    if (!email || email.trim().length === 0) {
        errors.push("Email is required");
    } else {
        if (!email.includes("@")) {
            errors.push("Email must contain @");
        }
        if (!email.includes(".")) {
            errors.push("Email must contain a domain");
        }
        if (email.length > 254) {
            errors.push("Email is too long");
        }
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}

/**
 * Deep clone object (ใช้ structuredClone หรือ JSON fallback)
 */
export function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}
