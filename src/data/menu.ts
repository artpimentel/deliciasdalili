interface Product {
  id: string;
  name: string;
  description?: string;
  image: string;
  flavors: string[];
  category?: string;
  available?: boolean;
}

export const menu: Product[] = [
  {
    id: "empadas",
    name: "Empadas",
    description: "",
    image: "/salgados/empadas.jpg",
    flavors: [
      "Bacalhau",
      "Calabresa",
      "Camarão",
      "Carne Seca",
      "Frango",
      "Queijo",
      "Romeu e Julieta",
    ],
    category: "assados",
    available: true,
  },
  {
    id: "enroladinhos",
    name: "Enroladinhos",
    description: "",
    image: "/salgados/enroladinhos.jpg",
    flavors: ["Bacon c/ Ameixa"],
    category: "assados",
    available: true,
  },
  {
    id: "mini-esfihas",
    name: "Mini Esfihas",
    description: "",
    image: "/salgados/mini-esfihas.jpg",
    flavors: ["Carne", "Frango", "Queijo"],
    category: "assados",
    available: true,
  },
  {
    id: "mini-hamburgueres",
    name: "Mini Hamburgueres",
    description: "",
    image: "/salgados/mini-hamburgueres.jpg",
    flavors: ["Carne"],
    category: "assados",
    available: true,
  },

  {
    id: "mini-hotdogs",
    name: "Mini Hotdogs",
    description: "",
    image: "/salgados/mini-hotdogs.jpg",
    flavors: ["Salsicha"],
    category: "assados",
    available: true,
  },

  {
    id: "mini-joelhos",
    name: "Mini Joelhos",
    description: "",
    image: "/salgados/mini-joelhos.jpg",
    flavors: ["Frango", "Queijo c/ Presunto"],
    category: "salgados-assados",
    available: true,
  },
  {
    id: "mini-paezinhos",
    name: "Mini Pãezinhos",
    description: "",
    image: "/salgados/mini-paezinhos.jpg",
    flavors: ["Bacalhau", "Ricota c/ Peito de Peru"],
    category: "assados",
    available: true,
  },

  {
    id: "mini-pasteis",
    name: "Mini Pastéis",
    description: "",
    image: "/salgados/mini-pasteis.jpg",
    flavors: [
      "Bacalhau",
      "Calabresa",
      "Camarão",
      "Carne",
      "Carne Seca",
      "Frango",
      "Queijo c/ Presunto",
      "Romeu e Julieta",
    ],
    category: "assados",
    available: true,
  },

  {
    id: "mini-pizzas",
    name: "Mini Pizzas",
    description: "",
    image: "/salgados/mini-pizzas.jpg",
    flavors: ["Calabresa", "Muçarela", "Presunto"],
    category: "assados",
    available: true,
  },
];
