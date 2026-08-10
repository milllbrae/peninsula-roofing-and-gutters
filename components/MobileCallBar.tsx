import { primaryPhone } from "@/lib/siteConfig";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-soft bg-navy p-3 sm:hidden">
      <a
        href={primaryPhone.href}
        className="flex h-11 w-full items-center justify-center bg-signal text-base font-bold text-white transition-colors active:bg-signal-deep"
        aria-label={`Call ${primaryPhone.label}`}
      >
        Call {primaryPhone.label}
      </a>
    </div>
  );
}
