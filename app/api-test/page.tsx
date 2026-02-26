"use client";

import { useAuth } from "@clerk/nextjs";

export default function ApiTestPage() {
  const { getToken } = useAuth();

  const testApi = async () => {
    const token = await getToken({ template: "default" });

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/floor-table`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(res.status);
  };

  return <button onClick={testApi}>Test Admin API</button>;
}