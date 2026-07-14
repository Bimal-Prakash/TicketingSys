"use server";

import {
  getAllTicketsExport,
  getAllCompletionLogsExport,
  getAllActivityLogsExport,
} from "@/services/export.service";

export async function fetchTicketsForExportAction() {
  const { data, error } = await getAllTicketsExport();
  if (error) throw new Error(error);
  return data;
}

export async function fetchCompletionLogsForExportAction() {
  const { data, error } = await getAllCompletionLogsExport();
  if (error) throw new Error(error);
  return data;
}

export async function fetchActivityLogsForExportAction() {
  const { data, error } = await getAllActivityLogsExport();
  if (error) throw new Error(error);
  return data;
}
