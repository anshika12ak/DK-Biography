import { useState } from "react";
import { Box, Button, Container, TextField } from "@mui/material";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import { useLanguage } from "../hooks/useLanguage";

const CONTACT_EMAIL = process.env.REACT_APP_CONTACT_EMAIL || "rajnishmishra198@gmail.com";
const WEB3FORMS_ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY || "";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function openEmailFallback(submission, setStatus, page, form) {
  openEmailDraft(submission);
  setStatus(page.emailFallback || "Your email app has opened with this message. Please send it from there.");
  form.reset();
}

function openEmailDraft(submission) {
  const mailBody = [
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone || "Not provided"}`,
    `Language: ${submission.language}`,
    "",
    submission.message,
  ].join("\n");

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(submission.subject)}&body=${encodeURIComponent(mailBody)}`;
}

async function submitToWeb3Forms(submission) {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Website contact: ${submission.subject}`,
      from_name: "Dhananjaya Kumar Website",
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
      message: submission.message,
      language: submission.language,
      botcheck: "",
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Unable to send your message.");
  }

  return result;
}

async function submitToLocalApi(submission) {
  const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.message || "Unable to send your message.");
    error.statusCode = response.status;
    error.fallbackToEmail = response.status >= 500 || !result.message;
    throw error;
  }

  return result;
}

export default function Contact() {
  const { labels, pages } = useLanguage();
  const page = pages.contact;
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setStatus("");

    const submission = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      language: window.location.pathname.startsWith("/hi") ? "hi" : "en",
    };

    try {
      const result = WEB3FORMS_ACCESS_KEY
        ? await submitToWeb3Forms(submission)
        : await submitToLocalApi(submission);

      setStatus(result.message || page.success);
      form.reset();
    } catch (error) {
      if (error instanceof TypeError || error.fallbackToEmail) {
        openEmailFallback(submission, setStatus, page, form);
        return;
      }

      setStatus(error.message || page.ready);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "ContactPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section">
        <Container maxWidth="lg">
          <Box className="contact-grid contact-grid-form-only">
            <Box component="form" className="contact-form" onSubmit={submit}>
              <TextField required name="name" label={labels.name} />
              <TextField required name="email" label={labels.email} type="email" />
              <TextField name="phone" label={labels.phone} />
              <TextField required name="subject" label={labels.subject} />
              <TextField required name="message" label={labels.message} multiline minRows={5} />
              <input className="honeypot-field" name="contact_extra_field" tabIndex="-1" autoComplete="new-password" aria-hidden="true" />
              <Button type="submit" variant="contained" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : labels.sendMessage}
              </Button>
              {status && <p className="form-status">{status}</p>}
            </Box>
          </Box>
        </Container>
      </section>
    </>
  );
}
