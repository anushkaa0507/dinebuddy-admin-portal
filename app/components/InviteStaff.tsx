"use client";

import { useOrganization } from "@clerk/nextjs";
import { useState } from "react";

export default function InviteStaff() {
  const { organization, isLoaded } = useOrganization();
  const [email, setEmail] = useState("");

  if (!isLoaded) return null;

  const invite = async () => {
    if (!organization) {
      alert("No organization found");
      return;
    }

    await organization.inviteMember({
      emailAddress: email,
      role: "org:staff",
    });

    alert("Invite sent");
    setEmail("");
  };

  return (
    <div>
      <input
        placeholder="staff@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={invite}>Invite Staff</button>
    </div>
  );
}