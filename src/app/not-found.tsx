export default function NotFound() {
  return (
    <>
      <style>{`
:root{
  --teal-dark:#0A6375;
  --teal:#1DCEC9;
  --coral:#FFB9AA;
  --cream:#FFEFE4;
  --dark:#2F3640;
  --bg:#FFFFFF;
  --bg-alt:#F6FAFA;
  --text:#1A2730;
  --muted:#4A6570;
  --light:#8AAAB5;
  --line:rgba(10,99,117,.12);
  --font-head:'Exo 2',sans-serif;
  --font-body:'Onest',sans-serif;
}

*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--font-body)}

.container{width:min(1240px, calc(100% - 48px));margin:0 auto}

.topbar{
  position:fixed;top:0;left:0;right:0;z-index:30;
  background:rgba(255,255,255,.88);
  backdrop-filter:blur(18px);
  border-bottom:1px solid var(--line);
}
.topbar-inner{height:72px;display:flex;align-items:center;justify-content:space-between}

.logo{font-weight:900;color:var(--teal-dark);font-size:22px}

.nav{display:flex;gap:12px}
.nav a{color:var(--muted);font-size:14px}

.btn{
  padding:12px 20px;
  border-radius:999px;
  font-weight:700;
}
.btn-primary{
  color:#fff;
  background:linear-gradient(135deg,var(--teal),var(--teal-dark));
}

.error-page{
  min-height:100vh;
  padding-top:72px;
  display:flex;
  align-items:center;
}

.page-inner{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:40px;
  align-items:center;
}

h1{
  font-size:120px;
  font-weight:900;
}
.title-small{
  display:block;
  font-size:40px;
  color:var(--teal-dark);
}

.lead{
  margin:20px 0;
  color:var(--muted);
}

.actions{display:flex;gap:12px}

.core{
  width:220px;
  height:220px;
  border-radius:50%;
  background:linear-gradient(135deg,var(--teal),var(--teal-dark));
  display:flex;
  align-items:center;
  justify-content:center;
  color:#fff;
  font-size:60px;
}
      `}</style>

      <header className="topbar">
        <div className="container topbar-inner">
          <a className="logo" href="/">DSTLab</a>
          <nav className="nav">
            <a href="/">Главная</a>
            <a href="/#services">Услуги</a>
            <a href="/#cases">Портфолио</a>
          </nav>
          <a className="btn btn-primary" href="/">На главную</a>
        </div>
      </header>

      <main className="error-page">
        <div className="container page-inner">
          <section>
            <h1>
              404
              <span className="title-small">страница не найдена</span>
            </h1>

            <p className="lead">
              Похоже, такой страницы больше нет или адрес введён неверно.
            </p>

            <div className="actions">
              <a href="/" className="btn btn-primary">
                На главную
              </a>
            </div>
          </section>

          <section className="visual">
            <div className="core">404</div>
          </section>
        </div>
      </main>
    </>
  );
}