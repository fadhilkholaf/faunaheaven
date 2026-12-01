import { requireAdmin } from "../../../../lib/server-auth";
import { dataResponse, handleRouteError } from "../../../../lib/api";
import { listRelationOptions } from "../../../../lib/admin/server";

/** Choices for relation dropdowns in admin forms. */
export async function GET() {
    try {
        await requireAdmin();
        return dataResponse(await listRelationOptions());
    } catch (error) {
        return handleRouteError(error);
    }
}
