'use client';

import Script from 'next/script';

export default function FloatingBookButton() {
  return (
    <Script
      src="https://widget.simplybook.me/v2/widget/widget.js"
      strategy="afterInteractive"
      onLoad={() => {
        // @ts-expect-error
        if (typeof SimplybookWidget !== 'undefined') {
          // @ts-expect-error
          new SimplybookWidget({
            widget_type: "button",
            url: "https://wheelcleandfw.simplybook.me",
            theme: "air",
            theme_settings: {
              timeline_hide_unavailable: "1",
              hide_past_days: "0",
              timeline_show_end_time: "0",
              timeline_modern_display: "as_slots",
              sb_base_color: "#7b8a78",
              display_item_mode: "block",
              booking_nav_bg_color: "#7b8a78",
              body_bg_color: "#ffffff",
              dark_font_color: "#474747",
              light_font_color: "#ffffff",
              btn_color_1: "#b0c3ac",
              sb_company_label_color: "#485146",
              hide_img_mode: "0",
              show_sidebar: "1",
              sb_busy: "#c7b3b3",
              sb_available: "#d6ebff"
            },
            timeline: "modern",
            datepicker: "top_calendar",
            is_rtl: false,
            app_config: {
              clear_session: 0,
              allow_switch_to_ada: 1,
              predefined: { provider: "2", service: "3" }
            },
            button_title: "Book Now",
            button_background_color: "#b37557",
            button_text_color: "#ffffff",
            button_position: "bottom",
            button_position_offset: "50%"
          });
        }
      }}
    />
  );
}