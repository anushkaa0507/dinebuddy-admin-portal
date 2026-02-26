import { auth } from "@clerk/nextjs/server";

export async function fetchAdminData() {
  const authData = auth();

  const token = await (await authData).getToken({ template: "default" });

  return fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/floor-table`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}