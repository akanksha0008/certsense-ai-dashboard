export interface DebugApiRequest {
  domain: string;
  errorMessage: string;
}

export interface DebugApiResponse {
  rootCause: string;
  impact: string;
  recommendedFix: string;
  confidenceScore: number;
  fixScript?: string;
  runbookSteps?: string[];
}

const USE_MOCK =
  typeof process !== "undefined" &&
  process.env.NEXT_PUBLIC_USE_MOCK_DEBUG === "true";

export async function callDebugApi(
  payload: DebugApiRequest,
): Promise<DebugApiResponse> {
  if (USE_MOCK) {
    return {
      rootCause: `Mock root cause for ${payload.domain}`,
      impact:
        "Mock impact: a subset of clients will fail TLS handshakes until the certificate configuration is corrected.",
      recommendedFix:
        "Mock fix: re-issue the certificate, upload the full chain (leaf + intermediate), and verify with an external TLS checker.",
      confidenceScore: 0.88,
      fixScript:
        "# Example remediation script (mock)\\n" +
        "openssl s_client -connect " +
        payload.domain +
        ":443 -showcerts \\\\\\n" +
        "  | openssl x509 -noout -text | grep -E 'Issuer|Subject'\\n" +
        "# Upload corrected full chain (leaf + intermediate) to your TLS terminator and reload it.",
      runbookSteps: [
        "Confirm the failing hostname and endpoint in your monitoring or logs.",
        "Use an OpenSSL or TLS checker command to inspect the presented certificate and full chain.",
        "Fetch the correct intermediate chain from the issuing CA or DigiCert portal.",
        "Update the TLS termination configuration to present the full chain and reload the service.",
        "Re-run external TLS checks to confirm that clients now validate the chain successfully.",
      ],
    };
  }

  const res = await fetch("/api/debug", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Debug API request failed");
  }

  return (await res.json()) as DebugApiResponse;
}

