import React from "react";

export default function Status({ status }) {
  return <span className={`status ${status.toLowerCase()}`}>{status}</span>;
}
