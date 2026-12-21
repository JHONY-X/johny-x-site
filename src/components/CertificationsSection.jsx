import { CERTIFICATIONS } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-16 border-b border-[#202b25] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
            07 // CERTIFICATIONS
          </p>
          <h2
            id="certifications-heading"
            className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
          >
            Verified Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col rounded-xl border border-[#202b25] bg-[#111915] p-6 transition-colors hover:border-[#00e676]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202b25] bg-[#0d1210] text-[#00e676]">
                  <Icon name="award" className="h-5 w-5" />
                </span>
                <span className="font-mono-tech rounded border border-[#00e676]/35 bg-[#00e676]/10 px-2 py-0.5 text-[10px] font-medium text-[#00e676]">
                  {cert.badge}
                </span>
              </div>

              <h3 className="font-heading mt-4 text-lg font-semibold leading-snug text-[#f1f5f2]">
                {cert.title}
              </h3>

              <p className="font-mono-tech mt-2 text-xs text-[#00bfa5]">
                {cert.issuer} · {cert.date}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#929d97]">
                {cert.description}
              </p>

              <div className="mt-auto border-t border-[#202b25] pt-4 mt-5">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00e676] hover:underline"
                  >
                    <span>Verify Credential</span>
                    <Icon name="external" className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="font-mono-tech text-[11px] text-[#929d97]/80">
                    Certificate available on request
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
