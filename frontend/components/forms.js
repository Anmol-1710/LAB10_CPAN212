"use client";

import { useState } from "react";

export function QuickForm({ fields, submitLabel, onSubmit }) {
  const initialState = Object.fromEntries(fields.map((field) => [field.name, field.defaultValue || ""]));
  const [values, setValues] = useState(initialState);

  return (
    <form
      className="form"
      onSubmit={async (event) => {
        event.preventDefault();
        await onSubmit(values, () => setValues(initialState));
      }}
    >
      {fields.map((field) => (
        <label key={field.name}>
          {field.label}
          {field.type === "select" ? (
            <select
              value={values[field.name]}
              onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            >
              <option value="">Select</option>
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : field.type === "textarea" ? (
            <textarea
              rows="4"
              value={values[field.name]}
              onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            />
          ) : (
            <input
              type={field.type || "text"}
              value={values[field.name]}
              onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            />
          )}
        </label>
      ))}
      <button className="primary" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}

export function DataTable({ columns, rows }) {
  if (!rows.length) {
    return <p className="muted">No records found.</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.userId || row.policyId || row.claimId || row.amendmentId || row.reductionId || index}>
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
