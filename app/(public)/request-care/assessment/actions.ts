"use server";

import { sendTeamEmail, type EmailSection } from "@/lib/email";
import {
  assessmentSchema,
  careServices,
  dailyActivities,
  healthQuestions,
  type AssessmentValues,
} from "@/lib/assessment-schema";

export type SubmitAssessmentResult = { ok: true } | { ok: false; error: "invalid" | "send-failed" };

type Section = EmailSection & { title: string };

function formatCareDate(date: string) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${date}T00:00:00Z`));
}

function buildSections(v: AssessmentValues): Section[] {
  const isCompany = v.supportType === "Company Services";
  const liveIn = !isCompany && v.service === "live-in-care";
  const careDates = v.careDateTo
    ? `${formatCareDate(v.careDateFrom)} to ${formatCareDate(v.careDateTo)}`
    : formatCareDate(v.careDateFrom);
  const detailFor: Partial<Record<string, string>> = {
    allergies: v.allergies === "Yes" ? v.allergyDetails : "",
    woundDressing: v.woundDressing === "Yes" ? v.woundDetails : "",
    medication: v.medication === "Yes" ? v.medicationDetails : "",
  };
  const other = isCompany
    ? v.companyReasons.includes("Other organizational healthcare needs") ? v.otherCompany : ""
    : v.homeReasons.includes("Other") ? v.otherHome : "";

  const sections: Section[] = [
    {
      title: "Patient Details",
      rows: [
        ["Full Name", v.fullName],
        ["Age", v.age],
        ["Gender", v.gender],
        ["Phone", v.phone],
        ["Email", v.email],
        ["Home Address", v.address],
        ["Emergency Contact", `${v.emergencyName}, ${v.emergencyPhone}`],
      ],
    },
    {
      title: "Reason for Care",
      rows: [
        ["Support Type", v.supportType],
        isCompany
          ? ["Organization", v.organizationName]
          : ["Care Service", careServices.find(s => s.value === v.service)?.label ?? "Not sure yet"],
        ["Support Needed", (isCompany ? v.companyReasons : v.homeReasons).join(", ")],
        ...(other ? [["Additional Details", other] as [string, string]] : []),
      ],
    },
  ];
  if (!isCompany) {
    sections.push(
      { title: "Daily Living", rows: dailyActivities.map(a => [a.label, v.dailyLiving[a.value]]) },
      {
        title: "Health Information",
        rows: healthQuestions.map(q => [q.label, detailFor[q.value] ? `${v[q.value]}, ${detailFor[q.value]}` : v[q.value]]),
      },
    );
  }
  sections.push({
    title: "Requested Schedule",
    rows: [
      ["Frequency", liveIn ? "Live-in Care" : v.frequency],
      ["Intended Care Dates", careDates],
      ["Preferred Time", v.preferredTime],
    ],
  });
  return sections;
}

export async function submitAssessment(input: AssessmentValues): Promise<SubmitAssessmentResult> {
  const parsed = assessmentSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const values = parsed.data;
  const sent = await sendTeamEmail({
    senderName: "IML Care Requests",
    subject: `New care request: ${values.supportType === "Company Services" ? values.organizationName : values.fullName}`,
    heading: "New care request",
    intro: "Submitted through the Request Care form on the website.",
    replyTo: values.email,
    sections: buildSections(values),
  });
  return sent ? { ok: true } : { ok: false, error: "send-failed" };
}