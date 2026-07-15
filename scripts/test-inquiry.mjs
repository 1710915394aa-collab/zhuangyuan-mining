const baseUrl = process.env.INQUIRY_TEST_URL || "http://localhost:3000";
const endpoint = new URL("/api/inquiries", baseUrl).toString();

const payload = {
  kind: "contact",
  name: "Zhongyuan Test Lead",
  country: "Indonesia",
  whatsapp: "+6280000000000",
  email: "test@example.com",
  product: "S21 200T",
  quantity: "1",
  message: `Automated inquiry storage test at ${new Date().toISOString()}`,
  locale: "en",
  source: "inquiry-test-script",
  page_url: `${baseUrl}/en/contact`
};

async function request(path, options) {
  const response = await fetch(new URL(path, baseUrl), options);
  const text = await response.text();

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }

  return { response, body };
}

const health = await request("/api/inquiries", { method: "GET" });
console.log("Inquiry API health:", health.body);

if (!health.response.ok || !health.body?.configured) {
  console.error(
    "Supabase is not configured for this deployment. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run this test again."
  );
  process.exitCode = 1;
} else {
  const insert = await request("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  console.log("Inquiry insert result:", insert.body);

  if (!insert.response.ok || !insert.body?.stored) {
    console.error("Inquiry insert failed. Check Supabase schema, RLS policies and service role key.");
    process.exitCode = 1;
  } else {
    console.log("Supabase inquiry insert test passed.");
  }
}
