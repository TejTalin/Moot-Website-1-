import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function DisclaimerBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("mmcs-disclaimer-ack")) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur">
      <div className="container-page flex flex-wrap items-center gap-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <p className="min-w-[16rem] flex-1">
          A quick note, as required by the Bar Council of India: nothing on this
          website is advertising, soliciting or an invitation for legal work. It
          is a student society page, shared purely for information about our
          moots and activities.
        </p>
        <button
          type="button"
          onClick={() => {
            localStorage.setItem("mmcs-disclaimer-ack", "1");
            setShow(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          Got it <X className="size-3" />
        </button>
      </div>
    </div>
  );
}
