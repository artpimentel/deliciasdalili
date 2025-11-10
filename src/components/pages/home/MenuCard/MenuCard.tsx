"use client";

import { useState } from "react";

import styles from "./MenuCard.module.css";

import { menu } from "@/data/menu";

export default function Menu() {
  const [selected, setSelected] = useState(0);

  return (
    <article className={styles.menuCard}>
      <div className={styles.layout}>
        <aside className={styles.options}>
          {menu.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelected(index)}
              className={selected === index ? styles.active : ""}
            >
              {item.name}
            </button>
          ))}
        </aside>
        <div className={styles.content}>
          <img
            src={menu[selected].image}
            alt={menu[selected].name}
            className={styles.image}
          />
          <div className={styles.info}>
            <h2>{menu[selected].name}</h2>
            <ul className={styles.flavorsList}>
              {menu[selected].flavors.map((item, index) => (
                <li key={index} className={styles.flavorsItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
