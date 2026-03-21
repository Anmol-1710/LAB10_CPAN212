"use client";

import { useEffect, useState } from "react";
import { DataTable } from "./forms";

export default function AsyncTable({ load, dataKey, columns, setError, reloadKey = "" }) {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    load()
      .then((data) => setRows(data[dataKey] || []))
      .catch((error) => setError(error.message));
  }, [load, dataKey, reloadKey, setError]);

  return <DataTable columns={columns} rows={rows} />;
}
