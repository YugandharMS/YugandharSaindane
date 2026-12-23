import { useState, type FormEvent } from "react";
import { EMAIL } from "./data";

const ENDPOINT = "https://formspree.io/f/xgayplbb";
type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="box connect" id="contact">
      <p>CONNECT // LET’S COLLABORATE</p>
      <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL} ↗</a>
      <form onSubmit={send}>
        <textarea name="message" rows={1} required aria-label="Your message" placeholder="Type a message…"
          value={message} onChange={e => { setMessage(e.target.value); setStatus("idle"); }} />
        <div className={message ? "more open" : "more"}>
          <input type="email" name="email" required aria-label="Your email" placeholder="Your email" />
          <button disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
        </div>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden />
        <p role="status" className={status}>
          {status === "sent" && "Message sent. Thank you!"}
          {status === "error" && "Not sent. Try again or email me directly."}
        </p>
      </form>
    </div>
  );
}
