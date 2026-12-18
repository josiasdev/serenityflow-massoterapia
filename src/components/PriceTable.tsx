interface PriceItem {
  name: string;
  price: string;
}

const priceList: PriceItem[] = [
  { name: "Massagem relaxante completa", price: "R$ 120" },
  { name: "Massagem relaxante + Ventosaterapia", price: "R$ 90" },
  { name: "Drenagem linfática (abdômen)", price: "R$ 100" },
  { name: "Drenagem linfática completa", price: "R$ 130" },
  { name: "Massagem estética (abdômen)", price: "R$ 110" },
  { name: "Liberação miofascial + ventosaterapia", price: "R$ 100" },
  { name: "Massagem com pedras quentes", price: "R$ 110" },
  { name: "Limpeza de pele", price: "R$ 90" },
];

interface PriceTableProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export default function PriceTable({ onOpenBooking }: PriceTableProps) {
  return (
    <section className="price-list fade-in-scroll" id="precos">
      <div className="container">
        <h2 className="section-title">Tabela de Preços Completa</h2>
        <div className="gold-line center"></div>
        <div className="table-container">
          <table>
            <tbody>
              {priceList.map((item, idx) => (
                <tr key={idx}>
                  <td className="service-name">{item.name}</td>
                  <td className="price-val">{item.price}</td>
                  <td className="action-td">
                    <button
                      className="table-book-btn"
                      onClick={() => onOpenBooking(item.name)}
                      title={`Agendar ${item.name}`}
                    >
                      Agendar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
