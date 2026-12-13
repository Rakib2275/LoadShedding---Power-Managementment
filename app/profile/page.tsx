"use client";

import { FormEvent, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { getAccessToken } from "@/lib/session";
import { ProfileImageControl } from "../components/profile-image-control";
import { WorkspacePage } from "../components/workspace-page";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  imageUrl: string;
  contactNumber: string | null;
  address: string | null;
  emailVerified: boolean;
  createdAt: string;
};

function ProfileForm() {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setLoading(false);
      setError("Please log in to edit your profile.");
      return;
    }

    apiRequest<User>("/api/v1/auth/me", {}, token)
      .then((response) => {
        setUser(response.data);
        setName(response.data.name);
        setEmail(response.data.email);
        setContactNumber(response.data.contactNumber ?? "");
        setAddress(response.data.address ?? "");
      })
      .catch((requestError) =>
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load profile.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = getAccessToken();
    if (!token) {
      setError("Please log in again.");
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await apiRequest<User>(
        "/api/v1/user/profile",
        {
          method: "PATCH",
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            contactNumber: contactNumber.trim(),
            address: address.trim(),
          }),
        },
        token,
      );
      setNotice(response.message);
      setUser(response.data);
      setName(response.data.name);
      setEmail(response.data.email);
      setContactNumber(response.data.contactNumber ?? "");
      setAddress(response.data.address ?? "");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to save your profile.",
      );
    } finally {
      setSaving(false);
    }
  }

  function updateImage(imageUrl: string) {
    setUser((currentUser) =>
      currentUser ? { ...currentUser, imageUrl } : currentUser,
    );
  }

  if (loading) return <div className="workspace-empty">Loading profile…</div>;
  if (!user) {
    return (
      <p className="workspace-message workspace-error" role="alert">
        {error || "Profile unavailable."}
      </p>
    );
  }

  return (
    <section className="workspace-card profile-card">
      <div className="workspace-card-heading">
        <div>
          <span className="eyebrow">ACCOUNT DETAILS</span>
          <h3>Edit profile</h3>
        </div>
        <span className="admin-role-badge">{user.role.replaceAll("_", " ")}</span>
      </div>
      <div className="profile-identity">
        <div className="profile-image-large">
          <ProfileImageControl
            imageUrl={user.imageUrl}
            name={user.name}
            onImageUploaded={updateImage}
          />
        </div>
        <div className="profile-identity-details">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <span className={`profile-status profile-status-${user.status.toLowerCase()}`}>
            {user.status.replaceAll("_", " ")}
          </span>
        </div>
      </div>

      {notice && <p className="form-notice" role="status">{notice}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}

      <form className="workspace-form profile-form" onSubmit={submit}>
        <div className="workspace-form-row">
          <label>
            Full name
            <input
              autoComplete="name"
              maxLength={20}
              minLength={4}
              onChange={(event) => setName(event.target.value)}
              required
              value={name}
            />
          </label>
          <label>
            Email address
            <input
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </label>
        </div>
        <div className="workspace-form-row">
          <label>
            Phone number
            <input
              autoComplete="tel"
              maxLength={30}
              onChange={(event) => setContactNumber(event.target.value)}
              placeholder="Add your phone number"
              type="tel"
              value={contactNumber}
            />
          </label>
          <label>
            Address
            <input
              autoComplete="street-address"
              maxLength={500}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Add your address"
              value={address}
            />
          </label>
        </div>
        <button className="button button-dark" disabled={saving} type="submit">
          {saving ? "Saving…" : "Save changes"}
        </button>
      </form>

      <div className="profile-account-details">
        <h4>Account information</h4>
        <dl>
          <div>
            <dt>Email verification</dt>
            <dd>{user.emailVerified ? "Verified" : "Not verified"}</dd>
          </div>
          <div>
            <dt>Member since</dt>
            <dd>
              {new Intl.DateTimeFormat(undefined, {
                dateStyle: "medium",
              }).format(new Date(user.createdAt))}
            </dd>
          </div>
          <div>
            <dt>Account ID</dt>
            <dd>{user.id}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default function ProfilePage() {
  return (
    <WorkspacePage page="profile">
      <ProfileForm />
    </WorkspacePage>
  );
}
