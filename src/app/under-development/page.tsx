export default function UnderDevelopment() {
  return (
    <>
      <style>{`
body{background:#07131d;color:#fff;font-family:'Onest',sans-serif}

.container{width:min(1240px, calc(100% - 48px));margin:0 auto}

.topbar{
  position:fixed;top:0;left:0;right:0;
  background:rgba(7,19,29,.8);
  backdrop-filter:blur(18px);
}
.topbar-inner{
  height:72px;
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.dev-page{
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
  font-size:56px;
  font-weight:900;
}

.lead{
  margin:20px 0;
  opacity:.7;
}

.btn{
  padding:12px 20px;
  border-radius:999px;
  font-weight:700;
}

.btn-primary{
  background:linear-gradient(135deg,#1DCEC9,#0A6375);
  color:#fff;
}
      `}</style>

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="/">DSTLab</a>
        </div>
      </header>

      <main className="dev-page">
        <div className="container page-inner">
          <section>
            <h1>Раздел в разработке</h1>

            <p className="lead">
              Мы готовим этот раздел. Скоро он будет доступен.
            </p>

            <a href="/" className="btn btn-primary">
              На главную
            </a>
          </section>
        </div>
      </main>
    </>
  );
}