"use client";

import { ArrowUpRight } from "lucide-react";
import { OTHER_CRAFTS } from "@/lib/data/portfolio";
import { scrollToAnchor } from "@/lib/animations/scroll";
import styles from "./OtherCraftsSection.module.css";

export function OtherCraftsSection() {
  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const header = document.getElementById("main-header");
      const headerHeight = header ? header.offsetHeight : 0;
      scrollToAnchor(href, -headerHeight);
    }
  };

  return (
    <section className={styles.craftsSection} id="crafts">
      <div className={styles.headerRow}>
        <h3 className={styles.archiveHeading}>
          MORE PROJECTS<span className={styles.orangeDot}>.</span>
        </h3>
      </div>

      <div className={styles.ledgerTable}>
        {OTHER_CRAFTS.map((craft) => (
          <a
            key={craft.num}
            href={craft.href}
            className={styles.craftRow}
            data-service-img={craft.image}
            data-cursor="view"
            data-cursor-tone="dark"
            onClick={(e) => handleClick(e, craft.href)}
          >
            <span className={styles.craftNum}>{craft.num}</span>
            <h4 className={styles.craftTitle}>{craft.title}</h4>
            <span className={styles.craftDomain}>{craft.domain}</span>

            <div className={styles.mobilePreview}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={craft.image} alt={craft.alt} loading="lazy" />
            </div>

            <div className={styles.craftTags}>
              {craft.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <span className={styles.craftArrow} aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
