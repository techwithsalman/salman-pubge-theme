from pathlib import Path

css_file = Path('2mcrafters.com/theme/pubg.css')
content = css_file.read_text(encoding='utf-8')

# Remove older phase 6 enclosed tunnel comments if any
idx = content.find('/* Phase 6: Final Photorealistic')
if idx != -1:
    content = content[:idx]
else:
    idx2 = content.find('/* Phase 6 enclosed tunnel */')
    if idx2 != -1:
        content = content[:idx2]

gallery_css = """
/* Phase 6: Final Photorealistic Tactical PUBG Exhibition Tunnel (Matching Target Reference) */
#gallery {
    background: #08090b !important;
}

#gallery .PrintGallery_pin__BDW1E {
    background: #08090b !important;
    position: sticky !important;
    top: 0 !important;
    width: 100% !important;
    height: 100vh !important;
    height: 100svh !important;
    overflow: hidden !important;
}

.PrintGallery_window__AF_6C {
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    background-color: #08090b !important;
    background-image: url('/images/salman/theme/environment/tunnel-master-1920.webp') !important;
    background-size: cover !important;
    background-position: center bottom !important;
    background-repeat: no-repeat !important;
    box-shadow: 0 40px 120px rgba(0,0,0,0.8), 0 0 0 1px rgba(229,166,43,0.2) !important;
}

/* Remove dark veil so master photorealistic environment displays immediately in full clarity */
.PrintGallery_veil__8GHBR {
    display: none !important;
    opacity: 0 !important;
}

.PrintGallery_dim___qA4F {
    display: none !important;
    opacity: 0 !important;
}

.PrintGallery_canvas__AYIfq {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    z-index: 2 !important;
}

/* Tactical Top-Left Heading: Non-blocking, cinematic, balanced */
.PrintGallery_caption__uMeev {
    position: absolute !important;
    top: 36px !important;
    left: 40px !important;
    right: auto !important;
    bottom: auto !important;
    z-index: 10 !important;
    pointer-events: none !important;
    max-width: 500px !important;
}

.PrintGallery_kicker__5yOFc {
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.85rem !important;
    letter-spacing: 0.28em !important;
    color: #e5a62b !important;
    text-transform: uppercase !important;
    margin: 0 0 6px 0 !important;
    text-shadow: 0 2px 10px rgba(0,0,0,0.95), 0 0 15px rgba(229,166,43,0.5) !important;
}

.PrintGallery_headline__B5k8z {
    font-family: var(--font-dive-display), "Arial Narrow", sans-serif !important;
    font-size: clamp(2rem, 3.8vw, 3.4rem) !important;
    letter-spacing: 0.04em !important;
    line-height: 1 !important;
    color: #ffffff !important;
    text-transform: uppercase !important;
    margin: 0 0 10px 0 !important;
    text-shadow: 0 4px 24px rgba(0,0,0,0.98), 0 0 20px rgba(229,166,43,0.3) !important;
}

.PrintGallery_headline__B5k8z .PrintGallery_mask___ffet > span {
    color: #ffffff !important;
}

.PrintGallery_enter__c2Ilw {
    pointer-events: auto !important;
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.85rem !important;
    color: #d8c29d !important;
    letter-spacing: 0.12em !important;
    text-transform: uppercase !important;
    background: transparent !important;
    border: none !important;
    cursor: pointer !important;
    padding: 0 !important;
    transition: all 0.2s ease !important;
}

.PrintGallery_enter__c2Ilw:hover {
    color: #ffc84a !important;
    text-shadow: 0 0 12px rgba(255,200,74,0.7) !important;
}

/* Tactical Controls: Cleanly spaced at the bottom */
.PrintGallery_arrows__Q2DaF {
    position: absolute !important;
    left: 40px !important;
    bottom: 32px !important;
    top: auto !important;
    display: flex !important;
    flex-direction: row !important;
    gap: 12px !important;
    z-index: 10 !important;
}

.PrintGallery_arrows__Q2DaF button {
    width: 46px !important;
    height: 46px !important;
    background: rgba(18, 22, 28, 0.88) !important;
    border: 1px solid rgba(229, 166, 43, 0.45) !important;
    color: #e5a62b !important;
    backdrop-filter: blur(8px) !important;
    border-radius: 4px !important;
    display: grid !important;
    place-items: center !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
}

.PrintGallery_arrows__Q2DaF button:hover {
    background: #e5a62b !important;
    color: #0b0d10 !important;
    box-shadow: 0 0 18px rgba(229, 166, 43, 0.6) !important;
    border-color: #ffc84a !important;
}

.PrintGallery_toggle__38yZE {
    position: absolute !important;
    right: 40px !important;
    bottom: 32px !important;
    z-index: 10 !important;
    background: rgba(18, 22, 28, 0.88) !important;
    border: 1px solid rgba(229, 166, 43, 0.4) !important;
    border-radius: 4px !important;
    padding: 4px !important;
    display: flex !important;
    gap: 4px !important;
    backdrop-filter: blur(8px) !important;
}

.PrintGallery_toggle__38yZE button {
    padding: 8px 18px !important;
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.85rem !important;
    letter-spacing: 0.12em !important;
    text-transform: uppercase !important;
    border: none !important;
    border-radius: 3px !important;
    background: transparent !important;
    color: #a0a6b2 !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
}

.PrintGallery_toggle__38yZE button[aria-pressed=true] {
    background: #e5a62b !important;
    color: #0b0d10 !important;
    font-weight: 700 !important;
    box-shadow: 0 0 12px rgba(229, 166, 43, 0.5) !important;
}

.PrintGallery_hint__hcjxt {
    position: absolute !important;
    right: 40px !important;
    top: 40px !important;
    color: rgba(229, 235, 240, 0.6) !important;
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.78rem !important;
    letter-spacing: 0.12em !important;
    text-transform: uppercase !important;
    z-index: 10 !important;
    margin: 0 !important;
}

/* Responsive Viewports */
@media (max-width: 1366px) {
    .PrintGallery_caption__uMeev {
        top: 28px !important;
        left: 32px !important;
    }
    .PrintGallery_headline__B5k8z {
        font-size: 2.6rem !important;
    }
    .PrintGallery_arrows__Q2DaF {
        left: 32px !important;
        bottom: 24px !important;
    }
    .PrintGallery_toggle__38yZE {
        right: 32px !important;
        bottom: 24px !important;
    }
}

@media (max-width: 900px) {
    .PrintGallery_window__AF_6C {
        background-image: url('/images/salman/theme/environment/tunnel-master-mobile.webp') !important;
        background-position: center center !important;
    }
    .PrintGallery_caption__uMeev {
        top: 20px !important;
        left: 20px !important;
        right: 20px !important;
        max-width: 100% !important;
    }
    .PrintGallery_headline__B5k8z {
        font-size: 2.1rem !important;
    }
    .PrintGallery_arrows__Q2DaF {
        left: 20px !important;
        bottom: 20px !important;
    }
    .PrintGallery_toggle__38yZE {
        right: 20px !important;
        bottom: 20px !important;
    }
    .PrintGallery_hint__hcjxt {
        display: none !important;
    }
}

@media (max-width: 500px) {
    .PrintGallery_caption__uMeev {
        top: 14px !important;
        left: 14px !important;
        right: 14px !important;
    }
    .PrintGallery_kicker__5yOFc {
        font-size: 0.72rem !important;
        letter-spacing: 0.16em !important;
    }
    .PrintGallery_headline__B5k8z {
        font-size: 1.65rem !important;
    }
    .PrintGallery_arrows__Q2DaF {
        left: 14px !important;
        bottom: 14px !important;
    }
    .PrintGallery_arrows__Q2DaF button {
        width: 38px !important;
        height: 38px !important;
    }
    .PrintGallery_toggle__38yZE {
        right: 14px !important;
        bottom: 14px !important;
    }
    .PrintGallery_toggle__38yZE button {
        padding: 6px 12px !important;
        font-size: 0.75rem !important;
    }
}
"""

content += gallery_css
css_file.write_text(content, encoding='utf-8')
print('Updated pubg.css with explicit window dimensions')
