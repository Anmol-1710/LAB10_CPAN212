"use client";

import AsyncTable from "../../components/AsyncTable";
import AuthGuard from "../../components/AuthGuard";
import PortalShell from "../../components/PortalShell";
import { QuickForm } from "../../components/forms";
import { api } from "../../lib/api";

export default function AdminPage() {
  return (
    <AuthGuard roles={["admin"]}>
      {(auth) => (
        <PortalShell
          auth={auth}
          title="Admin Management Portal"
          links={[
            { href: "/", label: "Home" },
            { href: "/customer", label: "Customer Portal" },
            { href: "/internal", label: "Internal Portal" },
            { href: "/admin", label: "Admin Dashboard" }
          ]}
          sections={[
            {
              title: "User Directory",
              render: ({ token, setError, reloadKey }) => (
                <AsyncTable
                  load={() => api.users(token)}
                  setError={setError}
                  reloadKey={reloadKey}
                  dataKey="users"
                  columns={[
                    { key: "userId", label: "User ID" },
                    { key: "username", label: "Username" },
                    { key: "accountStatus", label: "Status" },
                    { key: "roles", label: "Roles", render: (row) => row.roles.join(", ") }
                  ]}
                />
              )
            },
            {
              title: "Create User",
              render: ({ token, setError, setMessage, refresh }) => (
                <QuickForm
                  submitLabel="Create User"
                  fields={[
                    { name: "username", label: "Username" },
                    { name: "password", label: "Password", type: "password" },
                    { name: "userType", label: "User Type", type: "select", options: ["customer", "internal"] },
                    { name: "firstName", label: "First Name" },
                    { name: "lastName", label: "Last Name" },
                    { name: "email", label: "Email", type: "email" }
                  ]}
                  onSubmit={async (values, reset) => {
                    try {
                      await api.createUser(token, {
                        username: values.username,
                        password: values.password,
                        userType: values.userType,
                        roles: [values.userType === "internal" ? "customer_service" : "customer"],
                        profile: {
                          firstName: values.firstName,
                          lastName: values.lastName,
                          email: values.email
                        }
                      });
                      reset();
                      refresh();
                      setMessage("User created.");
                      setError("");
                    } catch (error) {
                      setError(error.message);
                    }
                  }}
                />
              )
            },
            {
              title: "Role Assignment",
              render: ({ token, setError, setMessage, refresh }) => (
                <>
                  <QuickForm
                    submitLabel="Assign Role"
                    fields={[
                      { name: "userId", label: "User ID" },
                      {
                        name: "role",
                        label: "Role",
                        type: "select",
                        options: [
                          "customer",
                          "agent",
                          "underwriter",
                          "claims_adjuster",
                          "customer_service",
                          "compliance_officer",
                          "admin"
                        ]
                      }
                    ]}
                    onSubmit={async (values, reset) => {
                      try {
                        await api.assignRole(token, values.userId, values.role);
                        reset();
                        refresh();
                        setMessage("Role assigned.");
                        setError("");
                      } catch (error) {
                        setError(error.message);
                      }
                    }}
                  />
                  <QuickForm
                    submitLabel="Remove Role"
                    fields={[
                      { name: "userId", label: "User ID" },
                      { name: "role", label: "Role To Remove" }
                    ]}
                    onSubmit={async (values, reset) => {
                      try {
                        await api.removeRole(token, values.userId, values.role);
                        reset();
                        refresh();
                        setMessage("Role removed.");
                        setError("");
                      } catch (error) {
                        setError(error.message);
                      }
                    }}
                  />
                </>
              )
            },
            {
              title: "User Detail And Edit",
              render: ({ token, setError, setMessage, refresh }) => (
                <>
                  <QuickForm
                    submitLabel="Lookup User"
                    fields={[{ name: "userId", label: "User ID" }]}
                    onSubmit={async (values) => {
                      try {
                        const result = await api.userById(token, values.userId);
                        setMessage(`Loaded ${result.user.username} with roles: ${result.user.roles.join(", ")}`);
                        setError("");
                      } catch (error) {
                        setError(error.message);
                      }
                    }}
                  />
                  <QuickForm
                    submitLabel="Update User Profile"
                    fields={[
                      { name: "userId", label: "User ID" },
                      { name: "accountStatus", label: "Account Status", type: "select", options: ["active", "inactive"] },
                      { name: "firstName", label: "First Name" },
                      { name: "lastName", label: "Last Name" },
                      { name: "email", label: "Email", type: "email" },
                      { name: "phoneNumber", label: "Phone Number" }
                    ]}
                    onSubmit={async (values, reset) => {
                      try {
                        await api.updateUser(token, values.userId, {
                          accountStatus: values.accountStatus || undefined,
                          profile: {
                            firstName: values.firstName,
                            lastName: values.lastName,
                            email: values.email,
                            phoneNumber: values.phoneNumber
                          }
                        });
                        reset();
                        refresh();
                        setMessage("User updated.");
                        setError("");
                      } catch (error) {
                        setError(error.message);
                      }
                    }}
                  />
                </>
              )
            },
            {
              title: "Account Activation Controls",
              render: ({ token, setError, setMessage, refresh }) => (
                <>
                  <QuickForm
                    submitLabel="Activate Account"
                    fields={[{ name: "userId", label: "User ID" }]}
                    onSubmit={async (values, reset) => {
                      try {
                        await api.activateUser(token, values.userId);
                        reset();
                        refresh();
                        setMessage("Account activated.");
                        setError("");
                      } catch (error) {
                        setError(error.message);
                      }
                    }}
                  />
                  <QuickForm
                    submitLabel="Deactivate Account"
                    fields={[{ name: "userId", label: "User ID" }]}
                    onSubmit={async (values, reset) => {
                      try {
                        await api.deactivateUser(token, values.userId);
                        reset();
                        refresh();
                        setMessage("Account deactivated.");
                        setError("");
                      } catch (error) {
                        setError(error.message);
                      }
                    }}
                  />
                </>
              )
            }
          ]}
        />
      )}
    </AuthGuard>
  );
}
