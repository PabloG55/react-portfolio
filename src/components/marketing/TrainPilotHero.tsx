"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./trainpilot.module.css";

type HeroCopy = { h1: string; run: string[]; runSub: string; gym: string[]; gymSub: string; switchLabel: string; runMode: string; gymMode: string; runAlt: string; gymAlt: string; download: string; note: string };

export default function TrainPilotHero({ store, copy }: { store: string; copy: HeroCopy }) {
  const [mode, setMode] = useState<"run" | "gym">("run");
  const screens = {
    run: { src: "/marketing/trainpilot-run-home.webp", alt: copy.runAlt },
    gym: { src: "/marketing/trainpilot-gym-workout-detail.webp", alt: copy.gymAlt },
  };

  return <section className={styles.hero} data-mode={mode} aria-labelledby="tp-title">
    <div className={styles.field} aria-hidden="true"><span /><span /></div>
    <h1 id="tp-title" className={styles.srOnly}>{copy.h1}</h1>
    <div className={`${styles.container} ${styles.heroGrid}`}>
      <div className={`${styles.side} ${styles.sideRun}`}>
        <p className={styles.display} aria-hidden="true"><span>{copy.run[0]}</span> <span>{copy.run[1]}</span> <span className={styles.runWord}>{copy.run[2]}</span></p>
        <p className={styles.sub}>{copy.runSub}</p>
      </div>
      <div className={styles.center}>
        <div className={styles.switch} role="group" aria-label={copy.switchLabel}>
          <button type="button" aria-pressed={mode === "run"} onClick={() => setMode("run")}>{copy.runMode}</button>
          <button type="button" aria-pressed={mode === "gym"} onClick={() => setMode("gym")}>{copy.gymMode}</button>
        </div>
        <div className={styles.phone}>
          <div className={styles.screen}>
            {Object.entries(screens).map(([key, screen]) => (
              <div key={key} className={styles.screenLayer} data-screen={key} data-active={mode === key} aria-hidden={mode !== key}>
                <Image src={screen.src} alt={screen.alt} fill sizes="320px" priority />
              </div>
            ))}
          </div>
        </div>
        <div className={styles.cta}>
          <a className={styles.button} href={store}>{copy.download}</a>
          <p className={styles.note}>{copy.note}</p>
        </div>
      </div>
      <div className={`${styles.side} ${styles.sideGym}`}>
        <p className={styles.display} aria-hidden="true"><span>{copy.gym[0]}</span> <span>{copy.gym[1]}</span> <span className={styles.gymWord}>{copy.gym[2]}</span></p>
        <p className={styles.sub}>{copy.gymSub}</p>
      </div>
    </div>
  </section>;
}
