import { NextRequest } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { requireAdmin } from "../../../../../lib/server-auth";
import {
    dataResponse,
    errorResponse,
    handleRouteError,
} from "../../../../../lib/api";
import { validationError } from "../../../../../lib/validation";
import {
    adminSchema,
    getAdminResource,
} from "../../../../../lib/admin/resources";
import {
    describePrismaError,
    serverResources,
} from "../../../../../lib/admin/server";

type Params = { params: Promise<{ entity: string; id: string }> };

function lookup(entity: string) {
    const resource = getAdminResource(entity);
    const server = serverResources[entity];
    return resource && server ? { resource, server } : null;
}

function prismaOrRouteError(error: unknown) {
    const known = describePrismaError(error);
    if (known) return errorResponse(known.code, known.message, known.status);
    return handleRouteError(error);
}

export async function PATCH(request: NextRequest, { params }: Params) {
    try {
        const user = await requireAdmin();
        const { entity, id } = await params;
        const found = lookup(entity);
        if (!found)
            return errorResponse("NOT_FOUND", "Sumber data admin tidak ditemukan.", 404);
        const { resource, server } = found;
        const parsed = adminSchema(resource, "update").safeParse(
            await request.json().catch(() => null),
        );
        if (!parsed.success)
            return Response.json(validationError(parsed.error), { status: 400 });
        if (entity === "users" && id === user.id && "role" in parsed.data)
            if (parsed.data.role !== "ADMIN")
                return errorResponse(
                    "SELF_DEMOTION",
                    "Kamu tidak dapat mencabut peran admin milikmu sendiri.",
                    400,
                    { role: ["Minta admin lain untuk mengubah peranmu."] },
                );
        const existing = await server.delegate().findUnique({ where: { id } });
        if (!existing) return errorResponse("NOT_FOUND", "Data tidak ditemukan.", 404);
        const fieldErrors = server.validate?.(parsed.data, existing);
        if (fieldErrors)
            return errorResponse(
                "VALIDATION_ERROR",
                "Periksa kembali isian yang ditandai.",
                400,
                Object.fromEntries(
                    Object.entries(fieldErrors).map(([k, v]) => [k, [v]]),
                ),
            );
        const data = server.toDb ? server.toDb(parsed.data) : parsed.data;
        const updated = await server.delegate().update({ where: { id }, data });
        await prisma.adminAuditLog.create({
            data: {
                userId: user.id,
                action: "UPDATE",
                entity,
                entityId: id,
                details: JSON.parse(JSON.stringify(parsed.data)),
            },
        });
        // Never echo full user rows (they are only listed with a safe select).
        return dataResponse(entity === "users" ? { id } : updated);
    } catch (error) {
        return prismaOrRouteError(error);
    }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
    try {
        const user = await requireAdmin();
        const { entity, id } = await params;
        const found = lookup(entity);
        if (!found)
            return errorResponse("NOT_FOUND", "Sumber data admin tidak ditemukan.", 404);
        if (!found.resource.canDelete)
            return errorResponse(
                "UNSUPPORTED",
                `Data ${found.resource.singular} tidak dapat dihapus dari admin.`,
                405,
            );
        await found.server.delegate().delete({ where: { id } });
        await prisma.adminAuditLog.create({
            data: { userId: user.id, action: "DELETE", entity, entityId: id },
        });
        return dataResponse({ id });
    } catch (error) {
        return prismaOrRouteError(error);
    }
}
