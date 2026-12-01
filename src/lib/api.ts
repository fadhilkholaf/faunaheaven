import { NextResponse } from "next/server";
import type { ApiError } from "./validation";

export function dataResponse<T>(data: T, status = 200) {
    return NextResponse.json({ data }, { status });
}

export function errorResponse(
    code: string,
    message: string,
    status: number,
    fieldErrors?: Record<string, string[]>,
) {
    const body: ApiError = {
        error: { code, message, ...(fieldErrors ? { fieldErrors } : {}) },
    };
    return NextResponse.json(body, { status });
}

export function handleRouteError(error: unknown) {
    if (error instanceof Error && error.message === "UNAUTHORIZED")
        return errorResponse(
            "UNAUTHORIZED",
            "Silakan masuk untuk melanjutkan.",
            401,
        );
    if (error instanceof Error && error.message === "FORBIDDEN")
        return errorResponse(
            "FORBIDDEN",
            "Kamu tidak memiliki izin untuk melakukan itu.",
            403,
        );
    console.error(error);
    return errorResponse(
        "INTERNAL_ERROR",
        "Terjadi kesalahan. Silakan coba lagi.",
        500,
    );
}
