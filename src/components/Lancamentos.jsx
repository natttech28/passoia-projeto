export function Lancamentos() {
  return (
    <section>
      <h2 className="section-title">APROVEITE OS LANÇAMENTOS</h2>

      <div className="lancamentos">
        <img
          src="https://i.imgur.com/4pO5zcd.jpeg"
          alt="Modelo"
          style={{ width: "300px", borderRadius: "8px" }}
        />

        <div className="lancamento-info">
          <h3>Matte Premium</h3>
          <p>
            Batom com fórmula macia, acabamento aveludado e alta duração.
          </p>

          <div className="colors">
            <div className="color-circle" style={{ background: "#9ca3db" }}></div>
            <div className="color-circle" style={{ background: "#c95c54" }}></div>
            <div className="color-circle" style={{ background: "#53241f" }}></div>
            <div className="color-circle" style={{ background: "#e58872" }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
