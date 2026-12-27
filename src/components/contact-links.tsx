import { CopyEmailButton } from "@/components/copy-email-button";
import { contactLinks } from "@/data/contact";
import { isPendingValue } from "@/lib/pending";

export function ContactLinks() {
  const availableLinks = contactLinks.filter(
    (item) => !isPendingValue(item.value),
  );

  return (
    <div className="contact-links">
      {availableLinks.map((item) => {
        const isMailto = item.href?.startsWith("mailto:");
        const isExternal = item.href?.startsWith("http");

        return (
          <div
            className={
              item.href
                ? "contact-link contact-link--clickable"
                : "contact-link"
            }
            key={item.label}
          >
            <div>
              <p>{item.label}</p>
              <div className="contact-link__value">
                {item.href ? (
                  <a
                    className="contact-link__primary"
                    href={item.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.value}
                    {isExternal ? <span aria-hidden="true"> ↗</span> : null}
                  </a>
                ) : (
                  <strong>{item.value}</strong>
                )}
                {isMailto ? <CopyEmailButton email={item.value} /> : null}
              </div>
              {item.description ? <small>{item.description}</small> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
