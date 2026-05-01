import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Phone, Send, CheckCircle2 } from "lucide-react";
import { CLINIC, SERVICES } from "@/lib/clinic";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const initial = { name: "", phone: "", email: "", service: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const setField = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e?.target ? e.target.value : e }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast.error("Please fill name, phone and message.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      };
      if (form.email.trim()) payload.email = form.email.trim();
      if (form.service) payload.service = form.service;
      await axios.post(`${API}/contact`, payload);
      setDone(true);
      setForm(initial);
      toast.success("Thank you! We'll call you back soon.");
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        "Could not send your message. Please call us directly.";
      toast.error(typeof msg === "string" ? msg : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-white to-[#FAFAF9]"
    >
      <div className="container mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: Pitch */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#3A564A]">
              <span className="h-px w-8 bg-[#3A564A]" />
              Get in touch
            </span>
            <h2 className="font-display font-bold text-stone-900 text-4xl sm:text-5xl tracking-tight mt-5 leading-[1.05]">
              Have a question?
              <br />
              <span className="italic text-[#3A564A]">We're listening.</span>
            </h2>
            <p className="mt-6 text-stone-600 leading-relaxed">
              Drop us a line — about a sensitive tooth, a second opinion, or
              just to ask if you really need that filling. We respond
              personally, usually the same day.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`tel:${CLINIC.phoneTel}`}
                data-testid="contact-phone-link"
                className="flex items-center gap-3 group"
              >
                <div className="grid place-items-center w-12 h-12 rounded-2xl bg-[#3A564A] text-[#FAFAF9]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">
                    Call now
                  </p>
                  <p className="font-display text-xl font-bold text-stone-900 group-hover:text-[#3A564A] transition-colors">
                    {CLINIC.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#3A564A]">
                  Walk-in hours
                </p>
                <p className="mt-2 text-stone-800">
                  Open 7 days a week · Closes 9 pm
                </p>
                <p className="text-sm text-stone-500 mt-1">{CLINIC.address}</p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white border border-stone-200 shadow-sm p-7 sm:p-10">
              {done ? (
                <div
                  data-testid="contact-success"
                  className="py-10 text-center"
                >
                  <div className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-[#3A564A]/10 text-[#3A564A]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-stone-900 mt-5">
                    Message received!
                  </h3>
                  <p className="text-stone-600 mt-2 max-w-md mx-auto">
                    Thanks for reaching out. Our team will call you back
                    shortly. For urgent care, call{" "}
                    <a
                      className="font-semibold text-[#3A564A]"
                      href={`tel:${CLINIC.phoneTel}`}
                    >
                      {CLINIC.phoneDisplay}
                    </a>
                    .
                  </p>
                  <Button
                    data-testid="send-another-btn"
                    variant="outline"
                    className="mt-6 rounded-full"
                    onClick={() => setDone(false)}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  data-testid="contact-form"
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full name</Label>
                      <Input
                        id="name"
                        data-testid="form-name"
                        value={form.name}
                        onChange={setField("name")}
                        placeholder="Your name"
                        className="h-11 rounded-xl focus-visible:ring-[#3A564A]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        data-testid="form-phone"
                        value={form.phone}
                        onChange={setField("phone")}
                        placeholder="+91 ..."
                        className="h-11 rounded-xl focus-visible:ring-[#3A564A]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        data-testid="form-email"
                        value={form.email}
                        onChange={setField("email")}
                        placeholder="you@example.com"
                        className="h-11 rounded-xl focus-visible:ring-[#3A564A]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service">Interested in</Label>
                      <Select
                        value={form.service}
                        onValueChange={setField("service")}
                      >
                        <SelectTrigger
                          id="service"
                          data-testid="form-service"
                          className="h-11 rounded-xl focus:ring-[#3A564A]"
                        >
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {SERVICES.map((s) => (
                            <SelectItem key={s.title} value={s.title}>
                              {s.title}
                            </SelectItem>
                          ))}
                          <SelectItem value="Other / Not sure">
                            Other / Not sure
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your message</Label>
                    <Textarea
                      id="message"
                      data-testid="form-message"
                      value={form.message}
                      onChange={setField("message")}
                      placeholder="Tell us briefly what's on your mind…"
                      rows={5}
                      className="rounded-xl focus-visible:ring-[#3A564A]"
                      required
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-stone-500 max-w-sm">
                      By submitting, you agree to be contacted by Dent Square
                      regarding your enquiry.
                    </p>
                    <Button
                      type="submit"
                      data-testid="form-submit"
                      disabled={loading}
                      className="rounded-full px-7 h-11 bg-[#3A564A] hover:bg-[#2C4239] text-[#FAFAF9]"
                    >
                      {loading ? "Sending..." : "Send message"}
                      {!loading && <Send className="w-4 h-4 ml-2" />}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
