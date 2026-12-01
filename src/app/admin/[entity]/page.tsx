import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminResource } from "../../../components/admin-resource";
import { getAdminResource } from "../../../lib/admin/resources";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ entity: string }>;
}): Promise<Metadata> {
    const { entity } = await params;
    return { title: getAdminResource(entity)?.title ?? "Tidak ditemukan" };
}

export default async function AdminEntityPage({
    params,
}: {
    params: Promise<{ entity: string }>;
}) {
    const { entity } = await params;
    if (!getAdminResource(entity)) notFound();
    return <AdminResource key={entity} resourceKey={entity} />;
}
