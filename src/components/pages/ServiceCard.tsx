import Link from "next/link";
import { Check } from "lucide-react";
import { Arrow } from "@/components/ui/Button";
import { serviceHref, type GtmService } from "@/lib/gtm-services";
import { serviceIcons } from "./serviceIcons";

/** One service, with what it includes. The whole card leads to its page. */
export function ServiceCard({ service }: { service: GtmService }) {
  const [Icon] = serviceIcons[service.slug];
  return (
    <Link
      href={serviceHref(service)}
      className="group flex h-full flex-col round-24 border border-edge bg-card p-6 transition-[border-color,translate,box-shadow] duration-300 ease-out-soft hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_4px_0_#c4cfe4,0_26px_40px_-20px_rgb(15_23_42/0.28)] sm:p-7"
    >
      <span className="grid size-12 place-items-center round-14 bg-accent-wash text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
        <Icon aria-hidden size={22} strokeWidth={1.8} />
      </span>
      <h3 className="mt-6 font-serif text-[26px] leading-tight tracking-[-0.02em]">{service.name}</h3>
      <p className="mt-2 text-[15px] leading-snug text-muted">{service.covers}</p>
      <ul className="mt-5 mb-7 space-y-2 border-t border-edge pt-5 text-[15px] font-medium">
        {service.included.slice(0, 3).map((item) => (
          <li key={item.title} className="flex items-center gap-2.5">
            <Check aria-hidden size={15} strokeWidth={3} className="shrink-0 text-accent" />
            {item.title}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-2 text-[15px] font-semibold text-accent">
        View Service <Arrow />
      </span>
    </Link>
  );
}
