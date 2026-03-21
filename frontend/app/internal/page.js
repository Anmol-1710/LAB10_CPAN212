"use client";

import AsyncTable from "../../components/AsyncTable";
import AuthGuard from "../../components/AuthGuard";
import PortalShell from "../../components/PortalShell";
import { QuickForm } from "../../components/forms";
import { api } from "../../lib/api";

const INTERNAL_ROLES = [
  "agent",
  "underwriter",
  "claims_adjuster",
  "customer_service",
  "compliance_officer",
  "admin"
];

export default function InternalPage() {
  return (
    <AuthGuard roles={INTERNAL_ROLES}>
      {(auth) => (
        <PortalShell
          auth={auth}
          title="Internal Operations Portal"
          links={[
            { href: "/", label: "Home" },
            { href: "/customer", label: "Customer Portal" },
            { href: "/internal", label: "Internal Dashboard" },
            { href: "/admin", label: "Admin Portal" }
          ]}
          sections={[
            {
              title: "Policy Management",
              render: ({ token, setError, setMessage, refresh, reloadKey }) => (
                <>
                  <AsyncTable
                    load={() => api.policies(token)}
                    setError={setError}
                    reloadKey={reloadKey}
                    dataKey="policies"
                    columns={[
                      { key: "policyNumber", label: "Policy Number" },
                      { key: "insuranceType", label: "Type" },
                      { key: "customerId", label: "Customer" },
                      { key: "status", label: "Status" }
                    ]}
                  />
                  {auth.user.roles.some((role) => ["agent", "admin"].includes(role)) ? (
                    <QuickForm
                      submitLabel="Create Policy"
                      fields={[
                        { name: "policyNumber", label: "Policy Number" },
                        { name: "insuranceType", label: "Insurance Type", type: "select", options: ["life", "car", "home"] },
                        { name: "customerId", label: "Customer ID" },
                        { name: "coverageAmount", label: "Coverage Amount", type: "number" },
                        { name: "premiumAmount", label: "Premium Amount", type: "number" },
                        { name: "effectiveDate", label: "Effective Date", type: "date" },
                        { name: "expiryDate", label: "Expiry Date", type: "date" }
                      ]}
                      onSubmit={async (values, reset) => {
                        try {
                          await api.createPolicy(token, values);
                          reset();
                          refresh();
                          setMessage("Policy created.");
                          setError("");
                        } catch (error) {
                          setError(error.message);
                        }
                      }}
                    />
                  ) : (
                    <p className="muted">Your role can review policies but cannot create them.</p>
                  )}
                </>
              )
            },
            {
              title: "Underwriting Review",
              render: ({ token, setError, setMessage, refresh, reloadKey }) => (
                <>
                  <AsyncTable
                    load={() => api.amendments(token)}
                    setError={setError}
                    reloadKey={reloadKey}
                    dataKey="amendments"
                    columns={[
                      { key: "amendmentId", label: "Amendment ID" },
                      { key: "policyId", label: "Policy ID" },
                      { key: "requestType", label: "Type" },
                      { key: "status", label: "Status" }
                    ]}
                  />
                  <AsyncTable
                    load={() => api.reductions(token)}
                    setError={setError}
                    reloadKey={reloadKey}
                    dataKey="reductions"
                    columns={[
                      { key: "reductionId", label: "Reduction ID" },
                      { key: "policyId", label: "Policy ID" },
                      { key: "requestedCoverage", label: "Requested Coverage" },
                      { key: "status", label: "Status" }
                    ]}
                  />
                  {auth.user.roles.some((role) => ["underwriter", "admin"].includes(role)) ? (
                    <>
                      <QuickForm
                        submitLabel="Approve/Reject Amendment"
                        fields={[
                          { name: "amendmentId", label: "Amendment ID" },
                          { name: "status", label: "Decision", type: "select", options: ["approved", "rejected"] },
                          { name: "reviewComment", label: "Review Comment", type: "textarea" }
                        ]}
                        onSubmit={async (values, reset) => {
                          try {
                            await api.reviewAmendment(token, values.amendmentId, {
                              status: values.status,
                              reviewComment: values.reviewComment
                            });
                            reset();
                            refresh();
                            setMessage("Amendment decision recorded.");
                            setError("");
                          } catch (error) {
                            setError(error.message);
                          }
                        }}
                      />
                      <QuickForm
                        submitLabel="Approve/Reject Reduction"
                        fields={[
                          { name: "reductionId", label: "Reduction ID" },
                          { name: "status", label: "Decision", type: "select", options: ["approved", "rejected"] },
                          { name: "reviewComment", label: "Review Comment", type: "textarea" }
                        ]}
                        onSubmit={async (values, reset) => {
                          try {
                            await api.reviewReduction(token, values.reductionId, {
                              status: values.status,
                              reviewComment: values.reviewComment
                            });
                            reset();
                            refresh();
                            setMessage("Reduction decision recorded.");
                            setError("");
                          } catch (error) {
                            setError(error.message);
                          }
                        }}
                      />
                    </>
                  ) : (
                    <p className="muted">Only underwriters and admins can approve amendments or reductions.</p>
                  )}
                </>
              )
            },
            {
              title: "Claims Review",
              render: ({ token, setError, setMessage, refresh, reloadKey }) => (
                <>
                  <AsyncTable
                    load={() => api.claims(token)}
                    setError={setError}
                    reloadKey={reloadKey}
                    dataKey="claims"
                    columns={[
                      { key: "claimId", label: "Claim ID" },
                      { key: "policyId", label: "Policy ID" },
                      { key: "claimAmount", label: "Amount" },
                      { key: "status", label: "Status" }
                    ]}
                  />
                  {auth.user.roles.some((role) => ["claims_adjuster", "admin"].includes(role)) ? (
                    <QuickForm
                      submitLabel="Approve/Reject Claim"
                      fields={[
                        { name: "claimId", label: "Claim ID" },
                        { name: "status", label: "Decision", type: "select", options: ["approved", "rejected"] },
                        { name: "decisionComment", label: "Decision Comment", type: "textarea" }
                      ]}
                      onSubmit={async (values, reset) => {
                        try {
                          await api.reviewClaim(token, values.claimId, {
                            status: values.status,
                            decisionComment: values.decisionComment
                          });
                          reset();
                          refresh();
                          setMessage("Claim decision recorded.");
                          setError("");
                        } catch (error) {
                          setError(error.message);
                        }
                      }}
                    />
                  ) : (
                    <p className="muted">Only claims adjusters and admins can approve or reject claims.</p>
                  )}
                </>
              )
            }
          ]}
        />
      )}
    </AuthGuard>
  );
}
