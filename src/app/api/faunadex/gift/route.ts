import { NextRequest } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "../../../../lib/server-auth";
import { giftDuplicate } from "../../../../lib/gamification";
import {
    dataResponse,
    errorResponse,
    handleRouteError,
} from "../../../../lib/api";

const schema = z.object({
    faunaEntryId: z.string().min(1),
    recipientUserId: z.string().min(1),
});

const giftErrors: Record<string, string> = {
    INVALID_RECIPIENT: "Pilih anggota FaunaHeaven lain.",
    RECIPIENT_NOT_FOUND: "Penerima tidak ditemukan.",
    NOT_ENOUGH_DUPLICATES: "Kamu butuh kartu duplikat untuk dihadiahkan.",
};

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user)
            return errorResponse(
                "UNAUTHORIZED",
                "Masuk untuk menghadiahkan kartu.",
                401,
            );
        const parsed = schema.safeParse(await request.json());
        if (!parsed.success)
            return errorResponse(
                "VALIDATION_ERROR",
                "Permintaan hadiah tidak valid.",
                400,
            );
        return dataResponse(
            await giftDuplicate(
                user.id,
                parsed.data.recipientUserId,
                parsed.data.faunaEntryId,
            ),
        );
    } catch (error) {
        if (error instanceof Error && giftErrors[error.message])
            return errorResponse(
                error.message,
                giftErrors[error.message],
                error.message === "INVALID_RECIPIENT" ? 400 : 409,
            );
        return handleRouteError(error);
    }
}
