export function Looks() {
  const looks = [
    { img: "https://i.imgur.com/vc1kH6e.jpeg", label: "LÁBIOS" },
    { img: "https://i.imgur.com/4pO5zcd.jpeg", label: "OLHOS" },
    { img: "https://i.imgur.com/s8G8ISZ.jpeg", label: "ROSTO" },
    { img: "https://i.imgur.com/CmGxFuh.jpeg", label: "TENDÊNCIA" },
  ];

  return (
    <section>
      <h2 className="section-title">LOOKS E DICAS DE MAQUIAGEM</h2>

      <div className="looks-grid">
        {looks.map((item) => (
          <div className="look-card" key={item.label}>
            <img src={item.img} alt={item.label} />
            <h3>{item.label}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}