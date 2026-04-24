export default function Home() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <h1 className="section-title">
            DSTLab — новый сайт в разработке
          </h1>

          <p className="section-sub">
            Мы аккуратно собираем новую версию сайта. Сейчас идёт настройка базовой архитектуры.
          </p>

          <div style={{ display: "flex", gap: "12px" }}>
            <button className="button-primary">
              Обсудить проект
            </button>

            <button className="button-secondary">
              Посмотреть кейсы
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}