"use client";

import * as React from "react";
import { Pagination } from "@/registry/werkui/pagination";

export default function PaginationDemo() {
  const [page, setPage] = React.useState(1);
  return <Pagination className="w-full max-w-2xl" page={page} pageCount={12} onPageChange={setPage} summary={`${page * 10 - 9} to ${page * 10} of 120`} />;
}
