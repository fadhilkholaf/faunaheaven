import { NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { requireAdmin } from "../../../../lib/server-auth";
import {
    dataResponse,
    errorResponse,
    handleRouteError,
} from "../../../../lib/api";
import { validationError } from "../../../../lib/validation";
import {
    adminSchema,
    getAdminResource,
} from "../../../../lib/admin/resources";
import {
    describePrismaError,
    serverResources,
} from "../../../../lib/admin/server";

type Params = { params: Promise<{ entity: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
    try {
        await requireAdmin();
        const { entity } = await params;
        const server = serverResources[entity];
        if (!server || !getAdminResource(entity))
            return errorResponse("NOT_FOUND", "Sumber data admin tidak ditemukan.", 404);
        const rows = await server.delegate().findMany(server.list);
        return dataResponse(server.toForm ? rows.map(server.toForm) : rows);
    } catch (error) {
        return handleRouteError(error);
    }
}

export async function POST(request: NextRequest, { params }: Params) {
    try {
        const user = await requireAdmin();
        const { entity } = await params;
        const resource = getAdminResource(entity);
        const server = serverResources[entity];
        if (!resource || !server)
            return errorResponse("NOT_FOUND", "Sumber data admin tidak ditemukan.", 404);
        if (!resource.canCreate)
            return errorResponse(
                "UNSUPPORTED",
                `Data ${resource.singular} tidak dapat dibuat dari admin.`,
                405,
            );
        const parsed = adminSchema(resource, "create").safeParse(
            await request.json().catch(() => null),
        );
        if (!parsed.success)
            return Response.json(validationError(parsed.error), { status: 400 });
        const fieldErrors = server.validate?.(parsed.data, null);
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
        const created = await server.delegate().create({ data });
        await prisma.adminAuditLog.create({
            data: {
                userId: user.id,
                action: "CREATE",
                entity,
                entityId: String(created.id),
                details: JSON.parse(JSON.stringify(parsed.data)),
            },
        });
        return dataResponse(created, 201);
    } catch (error) {
        const known = describePrismaError(error);
        if (known) return errorResponse(known.code, known.message, known.status);
        return handleRouteError(error);
    }
}
