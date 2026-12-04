'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

export default function BookingWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveWidget = () => {
      const iframe = document.querySelector('.sb-widget-iframe') as HTMLIFrameElement | null;
      if (iframe && containerRef.current && iframe.parentElement !== containerRef.current) {
        containerRef.current.appendChild(iframe);
        iframe.style.width = '2000px';
        iframe.style.height = '1600px';
        iframe.style.border = 'none';
        iframe.style.display = 'block';
      }
    };

    // Try a few times in case the iframe appears after the script finishes
    const intervals = [300, 800, 1500, 2500];
    const timers = intervals.map((delay) => setTimeout(moveWidget, delay));

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="booking-section py-16 sm:py-20 bg-cream/40">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="mb-8 text-center font-display text-3xl font-bold text-ink sm:text-4xl">
          Schedule Your Cleaning
        </h2>

        <div
          ref={containerRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
          style={{ minHeight: '720px' }}
        />
      </div>

      <Script
        src="https://widget.simplybook.me/v2/widget/widget.js"
        strategy="afterInteractive"
        onLoad={() => {
          // @ts-expect-error
          if (typeof SimplybookWidget !== 'undefined') {
            // @ts-expect-error
            new SimplybookWidget({
              widget_type: "iframe",
              url: "https://wheelcleandfw.simplybook.me",
              theme: "air",
              theme_settings: {
                timeline_hide_unavailable: "1",
                hide_past_days: "0",
                timeline_show_end_time: "0",
                timeline_modern_display: "as_slots",
                sb_base_color: "#8d9eab",
                display_item_mode: "block",
                booking_nav_bg_color: "#8d9eab",
                body_bg_color: "#ffffff",
                sb_review_image: "",
                dark_font_color: "#212528",
                light_font_color: "#ffffff",
                btn_color_1: "#b9c4ce",
                sb_company_label_color: "#b37557",
                hide_img_mode: "1",
                show_sidebar: "1",
                sb_busy: "#c7b3b3",
                sb_available: "#ebddde"
              },
              timeline: "modern",
              datepicker: "top_calendar",
              is_rtl: false,
              app_config: {
                clear_session: 0,
                allow_switch_to_ada: 1,
                predefined: { provider: "2" }
              }
            });
          }
        }}
      />
    </section>
  );
}