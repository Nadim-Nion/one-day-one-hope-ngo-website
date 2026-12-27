import { news, programs } from "../data";
export const News = () => (
  <section className="wrap space" id="News">
    <small>News & stories</small>
    <h2>Program stories</h2>
    <div className="grid md:grid-cols-3 gap-6">
      {news.map(([tag, title, text, i]) => (
        <article key={title}>
          <img
            className="w-full aspect-[1.5] object-cover rounded-2xl mb-5"
            loading="lazy"
            src={programs[i].image}
            alt=""
          />
          <small>{tag}</small>
          <h3 className="mt-3">{title}</h3>
          <details>
            <summary>Read story</summary>
            <p>{text}</p>
          </details>
        </article>
      ))}
    </div>
  </section>
);
