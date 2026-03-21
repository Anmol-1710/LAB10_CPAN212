"use client";

import AsyncTable from "../../components/AsyncTable";
import AuthGuard from "../../components/AuthGuard";
import PortalShell from "../../components/PortalShell";
import { QuickForm } from "../../components/forms";
import { api } from "../../lib/api";

export default function CustomerPage() {
  return (
    <AuthGuard roles={["customer", "admin"]}>
      {(auth) => (
        <PortalShell
          auth={auth}
          title="Customer Portal"
          links={[
            { href: "/", label: "Home" },
            { href: "/customer", label: "Customer Dashboard" },
            { href: "/internal", label: "Internal Portal" },
            { href: "/admin", label: "Admin Portal" }
          ]}
          sections={[
            {
              title: "My Profile",
              render: ({ token, setMessage, setError }) => (
                <QuickForm
                  submitLabel="Update Profile"
                  fields={[
                    { name: "firstName", label: "First Name", defaultValue: auth.user.profile.firstName },
                    { name: "lastName", label: "Last Name", defaultValue: auth.user.profile.lastName },
                    { name: "email", label: "Email", defaultValue: auth.user.profile.email },
                    { name: "phoneNumber", label: "Phone Number", defaultValue: auth.user.profile.phoneNumber },
                    { name: "city", label: "City", defaultValue: auth.user.profile.city },
                    { name: "preferredContactMethod", label: "Preferred Contact Method", defaultValue: auth.user.profile.preferredContactMethod }
                  ]}
                  onSubmit={async (values) => {
                    try {
                      await api.updateMe(token, values);
                      setMessage("Profile updated successfully.");
                      setError("");
                    } catch (error) {
                      setError(error.message);
                    }
                  }}
                />
              )
            },
            {
              title: "My Policies",
              render: ({ token, setError, reloadKey }) => (
                <AsyncTable
                  load={() => api.policies(token)}
                  setError={setError}
                  reloadKey={reloadKey}
                  dataKey="policies"
                  columns={[
                    { key: "policyNumber", label: "Policy Number" },
                    { key: "insuranceType", label: "Type" },
                    { key: "coverageAmount", label: "Coverage" },
                    { key: "status", label: "Status" }
                  ]}
                />
              )
            },
            {
              title: "Amendment Request",
              render: ({ token, setMessage, setError, refresh }) => (
                <QuickForm
                  submitLabel="Submit Amendment"
                  fields={[
                    { name: "policyId", label: "Policy ID" },
                    { name: "requestType", label: "Request Type" },
                    { name: "currentValue", label: "Current Value" },
                    { name: "requestedValue", label: "Requested Value" },
                    { name: "reason", label: "Reason", type: "textarea" }
                  ]}
                  onSubmit={async (values, reset) => {
                    try {
                      await api.createAmendment(token, values);
                      reset();
                      refresh();
                      setMessage("Amendment request submitted.");
                      setError("");
                    } catch (error) {
                      setError(error.message);
                    }
                  }}
                />
              )
            },
            {
              title: "Coverage Reduction",
              render: ({ token, setMessage, setError, refresh }) => (
                <QuickForm
                  submitLabel="Submit Reduction"
                  fields={[
                    { name: "policyId", label: "Policy ID" },
                    { name: "currentCoverage", label: "Current Coverage", type: "number" },
                    { name: "requestedCoverage", label: "Requested Coverage", type: "number" },
                    { name: "reason", label: "Reason", type: "textarea" }
                  ]}
                  onSubmit={async (values, reset) => {
                    try {
                      await api.createReduction(token, values);
                      reset();
                      refresh();
                      setMessage("Reduction request submitted.");
                      setError("");
                    } catch (error) {
                      setError(error.message);
                    }
                  }}
                />
              )
            },
            {
              title: "Submit Claim",
              render: ({ token, setMessage, setError, refresh }) => (
                <QuickForm
                  submitLabel="Submit Claim"
                  fields={[
                    { name: "policyId", label: "Policy ID" },
                    { name: "claimType", label: "Claim Type" },
                    { name: "incidentDate", label: "Incident Date", type: "date" },
                    { name: "claimAmount", label: "Claim Amount", type: "number" },
                    { name: "description", label: "Description", type: "textarea" }
                  ]}
                  onSubmit={async (values, reset) => {
                    try {
                      await api.createClaim(token, values);
                      reset();
                      refresh();
                      setMessage("Claim submitted successfully.");
                      setError("");
                    } catch (error) {
                      setError(error.message);
                    }
                  }}
                />
              )
            },
            {
              title: "My Claims",
              render: ({ token, setError, reloadKey }) => (
                <AsyncTable
                  load={() => api.claims(token)}
                  setError={setError}
                  reloadKey={reloadKey}
                  dataKey="claims"
                  columns={[
                    { key: "claimId", label: "Claim ID" },
                    { key: "claimType", label: "Type" },
                    { key: "claimAmount", label: "Amount" },
                    { key: "status", label: "Status" }
                  ]}
                />
              )
            }
          ]}
        />
      )}
    </AuthGuard>
  );
}
