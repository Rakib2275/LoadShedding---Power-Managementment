"use client";

import Link from "next/link";

type AccountMenuUser = {
  name: string;
  role: string;
  imageUrl?: string;
  email?: string;
};

export function AccountMenu({
  user,
  onLogout,
}: {
  user: AccountMenuUser;
  onLogout: () => void;
}) {
  const isAdmin = ["ADMIN", "SUPER_ADMIN"].includes(user.role);
  const roleLabel = user.role.replaceAll("_", " ");

  return (
    <details className="profile-menu">
      <summary aria-label={`Open ${roleLabel} account menu`}>
        <span className="account-menu-avatar">
          {user.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" src={user.imageUrl} />
          ) : (
            <span>{user.name.charAt(0).toUpperCase()}</span>
          )}
        </span>
        <span className="account-menu-role">{roleLabel}</span>
        <span aria-hidden="true" className="account-menu-chevron">⌄</span>
      </summary>
      <div className="profile-menu-popover">
        <div className="account-menu-user">
          <strong>{user.name}</strong>
          {user.email && <span>{user.email}</span>}
        </div>
        <Link href="/">Overview</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/areas">Service areas</Link>
        {user.role !== "OPERATOR" && <Link href="/payments">Billing</Link>}
        {isAdmin && <Link href="/admin">Admin dashboard</Link>}
        {isAdmin && <Link href="/users">Manage users</Link>}
        <button className="text-button" onClick={onLogout} type="button">
          Logout
        </button>
      </div>
    </details>
  );
}
