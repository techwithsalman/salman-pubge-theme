from pathlib import Path

css_file = Path('2mcrafters.com/theme/pubg.css')
content = css_file.read_text(encoding='utf-8')

# Remove existing gallery section if present
for marker in ['/* Phase 6: Final Photorealistic', '/* Phase 6 enclosed tunnel', '/* Phase 6:']:
    idx = content.find(marker)
    if idx != -1:
        content = content[:idx]
        break

gallery_css = """
/* Phase 6: 100% Genuine 3D Real-time Enclosed PUBG Tactical Exhibition Tunnel */
#gallery {
    background: #07080a !important;
}

#gallery .PrintGallery_pin__BDW1E {
    background: #07080a !important;
    position: sticky !important;
    top: 0 !important;
    width: 100% !important;
    height: 100vh !important;
    height: 100svh !important;
    overflow: hidden !important;
}

.PrintGallery_window__AF_6C {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    background-color: #07080a !important;
    background-image: none !important;
    box-shadow: 0 40px 120px rgba(0,0,0,0.8), 0 0 0 1px rgba(229,166,43,0.15) !important;
}

/* Remove dark veil and dim overlays so genuine 3D WebGL scene renders immediately */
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

/* Tactical Heading: Non-blocking, cleanly placed below header and clear of artwork */
.PrintGallery_caption__uMeev {
    position: absolute !important;
    top: clamp(64px, 8.5vh, 92px) !important;
    left: clamp(24px, 3.8vw, 56px) !important;
    right: auto !important;
    bottom: auto !important;
    z-index: 10 !important;
    pointer-events: none !important;
    max-width: 440px !important;
}

.PrintGallery_kicker__5yOFc {
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.78rem !important;
    letter-spacing: 0.24em !important;
    color: #e5a62b !important;
    text-transform: uppercase !important;
    margin: 0 0 6px 0 !important;
    text-shadow: 0 2px 10px rgba(0,0,0,0.95), 0 0 15px rgba(229,166,43,0.4) !important;
}

.PrintGallery_headline__B5k8z {
    font-family: var(--font-dive-display), "Arial Narrow", sans-serif !important;
    font-size: clamp(1.85rem, 3.2vw, 2.85rem) !important;
    letter-spacing: 0.04em !important;
    line-height: 1.05 !important;
    color: #ffffff !important;
    text-transform: uppercase !important;
    margin: 0 0 8px 0 !important;
    text-shadow: 0 4px 24px rgba(0,0,0,0.98), 0 0 20px rgba(229,166,43,0.25) !important;
}

.PrintGallery_headline__B5k8z .PrintGallery_mask___ffet > span {
    transform: none !important;
    animation: none !important;
    color: #ffffff !important;
}

.PrintGallery_enter__c2Ilw {
    display: inline-block !important;
    pointer-events: auto !important;
}

.PrintGallery_all__u_VkI {
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.74rem !important;
    letter-spacing: 0.16em !important;
    color: #e5a62b !important;
    text-transform: uppercase !important;
    text-decoration: none !important;
    border-bottom: 1px solid rgba(229,166,43,0.45) !important;
    padding-bottom: 2px !important;
    transition: color 0.2s, border-color 0.2s !important;
}

.PrintGallery_all__u_VkI:hover {
    color: #ffc857 !important;
    border-color: #ffc857 !important;
}

/* Controls: Arrows and Gallery/List switcher positioned unobtrusively */
.PrintGallery_arrows__Q2DaF {
    position: absolute !important;
    left: clamp(24px, 3.8vw, 56px) !important;
    bottom: clamp(24px, 3.8vh, 48px) !important;
    top: auto !important;
    z-index: 10 !important;
    display: flex !important;
    flex-direction: row !important;
    gap: 12px !important;
}

.PrintGallery_arrows__Q2DaF button {
    width: 44px !important;
    height: 44px !important;
    background: rgba(14,16,20,0.85) !important;
    border: 1px solid rgba(229,166,43,0.4) !important;
    color: #e5a62b !important;
    backdrop-filter: blur(8px) !important;
    transition: background 0.2s, border-color 0.2s, transform 0.2s !important;
}

.PrintGallery_arrows__Q2DaF button:hover {
    background: rgba(229,166,43,0.2) !important;
    border-color: #e5a62b !important;
    color: #ffffff !important;
    transform: scale(1.05) !important;
}

.PrintGallery_toggle__38yZE {
    position: absolute !important;
    right: clamp(24px, 3.8vw, 56px) !important;
    bottom: clamp(24px, 3.8vh, 48px) !important;
    z-index: 10 !important;
    background: rgba(14,16,20,0.85) !important;
    border: 1px solid rgba(229,166,43,0.3) !important;
    border-radius: 4px !important;
    backdrop-filter: blur(8px) !important;
}

.PrintGallery_toggle__38yZE button {
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.74rem !important;
    letter-spacing: 0.12em !important;
    color: #8c9099 !important;
    padding: 7px 14px !important;
}

.PrintGallery_toggle__38yZE button[aria-pressed=true] {
    background: #e5a62b !important;
    color: #08090b !important;
    font-weight: 700 !important;
}

.PrintGallery_hint__hcjxt {
    position: absolute !important;
    right: clamp(24px, 3.8vw, 56px) !important;
    bottom: clamp(74px, 9vh, 98px) !important;
    top: auto !important;
    left: auto !important;
    z-index: 10 !important;
    text-align: right !important;
    font-family: var(--mv-mono), monospace !important;
    font-size: 0.68rem !important;
    letter-spacing: 0.14em !important;
    color: rgba(255,255,255,0.45) !important;
    pointer-events: none !important;
}

/* Mobile & Tablet Overrides */
@media (max-width: 900px) {
    .PrintGallery_window__AF_6C {
        background-image: none !important;
    }
    .PrintGallery_caption__uMeev {
        top: 60px !important;
        left: 20px !important;
        right: 20px !important;
        max-width: 100% !important;
    }
    .PrintGallery_headline__B5k8z {
        font-size: 1.85rem !important;
    }
    .PrintGallery_arrows__Q2DaF {
        left: 18px !important;
        bottom: 18px !important;
    }
    .PrintGallery_toggle__38yZE {
        right: 18px !important;
        bottom: 18px !important;
    }
    .PrintGallery_hint__hcjxt {
        display: none !important;
    }
}

@media (max-width: 500px) {
    .PrintGallery_caption__uMeev {
        top: 54px !important;
        left: 14px !important;
        right: 14px !important;
    }
    .PrintGallery_kicker__5yOFc {
        font-size: 0.68rem !important;
        letter-spacing: 0.18em !important;
    }
    .PrintGallery_headline__B5k8z {
        font-size: 1.5rem !important;
    }
    .PrintGallery_arrows__Q2DaF {
        left: 12px !important;
        bottom: 12px !important;
    }
    .PrintGallery_arrows__Q2DaF button {
        width: 36px !important;
        height: 36px !important;
    }
    .PrintGallery_toggle__38yZE {
        right: 12px !important;
        bottom: 12px !important;
    }
    .PrintGallery_toggle__38yZE button {
        padding: 5px 10px !important;
        font-size: 0.68rem !important;
    }
}
"""

css_file.write_text(content.strip() + '\n\n' + gallery_css.strip() + '\n', encoding='utf-8')
print("Successfully cleaned pubg.css: hybrid background removed, genuine 3D styling applied.")
