import Image from "next/image";
import styles from "./Category.module.scss";

const categories = [
  { name: "Cafés", icon: "/coffe.png" },
  { name: "Parques", icon: "/park.png" },
  { name: "Restaurantes", icon: "/diner.png" },
  { name: "Mais lugares", icon: "/morePlaces.png" },
];

export default function CategoryList() {
  return (
    <section className={styles.section} aria-labelledby="categories-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <h2 id="categories-title">Explore por categoria</h2>
          <span aria-hidden="true" />
        </div>

        <div className={styles.list}>
          {categories.map((category) => (
            <div className={styles.card} key={category.name}>
              <span className={styles.iconBox}>
                <Image
                  src={category.icon}
                  alt=""
                  aria-hidden="true"
                  width={28}
                  height={28}
                />
              </span>

              <span className={styles.name}>{category.name}</span>
              <span className={styles.arrow} aria-hidden="true">›</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}