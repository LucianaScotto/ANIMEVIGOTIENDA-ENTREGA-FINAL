import { useState } from "react";
import {
  NextUIProvider,
  Navbar as NextUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Button,
  Card,
  CardBody,
  CardFooter,
  Chip,
  Badge,
  Input,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  RadioGroup,
  Radio,
} from "@nextui-org/react";

type Product = {
  id: string;
  name: string;
  category: string;
  filterKey: "FUNKOS" | "CAMISETAS" | "MANGAS";
  price: number;
  image: string;
  tone: string;
  inStock: boolean;
  badge: string;
  rating: number;
  description: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type ViewState = "home" | "product" | "cart" | "checkout" | "confirmation";

const products: Product[] = [
  {
    id: "funko-naruto",
    name: "FUNKO NARUTO",
    category: "FUNKOS DE ANIME",
    filterKey: "FUNKOS",
    price: 20,
    image: "https://cdn.juguetilandia.com/images/articulos/1999983075g00.jpg",
    tone: "#e8e1d6",
    inStock: true,
    badge: "Nuevo",
    rating: 5,
    description:
      "Figura oficial Funko Pop! Animation #1963 de Naruto Uzumaki en vinilo de 9 cm con caja ilustrada para coleccionistas.",
  },
  {
    id: "funko-luffy",
    name: "FUNKO LUFFY",
    category: "FUNKOS DE ANIME",
    filterKey: "FUNKOS",
    price: 20,
    image: "https://media.ldlc.com/r705/ld/products/00/06/24/41/LD0006244150.jpg",
    tone: "#ddd7cc",
    inStock: true,
    badge: "Nuevo",
    rating: 5,
    description:
      "Figura oficial Funko Pop! Animation #98 de Monkey D. Luffy con su icónico sombrero de paja. Edición estándar.",
  },
  {
    id: "camiseta-jjk",
    name: "Camiseta Jujutsu Kaisen",
    category: "CAMISETAS",
    filterKey: "CAMISETAS",
    price: 15,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOdWxvsbi9rDNqGne-axl4VD-5PGNaWEBfv_G-31crvw&s=10",
    tone: "#d5c4ad",
    inStock: true,
    badge: "Últimas piezas",
    rating: 4,
    description:
      "Camiseta 100% algodón orgánico de 190 g/m² con estampado frontal de Satoru Gojo de alta resistencia al lavado.",
  },
  {
    id: "manga-aot",
    name: "Manga Shingeki no Kyojin",
    category: "MANGAS",
    filterKey: "MANGAS",
    price: 20,
    image:
      "https://images-eu.ssl-images-amazon.com/images/I/81aads+i1KL._AC_UL600_SR600,600_.jpg",
    tone: "#dedbd3",
    inStock: false,
    badge: "Agotado",
    rating: 5,
    description:
      "Tomo 2 de Ataque a los Titanes de Hajime Isayama. Edición en español con sobrecubierta ilustrada.",
  },
];

function AppNavbar({
  cartCount,
  searchQuery,
  onSearchChange,
  onNavigate,
}: {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (view: ViewState) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <NextUINavbar
      isMenuOpen={menuOpen}
      onMenuOpenChange={setMenuOpen}
      maxWidth="2xl"
      isBordered
      className="border-[#173e35]/15 bg-[#f4f0e8]/95 backdrop-blur-sm"
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden"
        />
        <NavbarBrand>
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex size-8 items-center justify-center rounded-full border border-[#173e35]">
              <span className="h-3.5 w-3.5 rounded-full bg-[#b5492a]" />
            </span>
            <span className="font-serif text-[29px] leading-none tracking-[-0.04em] text-[#173e35]">
              ANIMEVIGO
            </span>
          </button>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent
        className="hidden gap-9 text-[12px] font-semibold uppercase tracking-[0.18em] md:flex"
        justify="center"
      >
        <NavbarItem>
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="hover:text-[#b5492a]"
          >
            Tienda
          </button>
        </NavbarItem>
        <NavbarItem>
          <button
            type="button"
            onClick={() => onNavigate("cart")}
            className="hover:text-[#b5492a]"
          >
            Carrito ({cartCount})
          </button>
        </NavbarItem>
        <NavbarItem>
          <a className="hover:text-[#b5492a]" href="#footer">
            Contacto
          </a>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent justify="end" className="gap-2">
        <NavbarItem className="hidden sm:flex">
          <Input
            type="search"
            size="sm"
            radius="full"
            value={searchQuery}
            onValueChange={(val) => {
              onSearchChange(val);
              onNavigate("home");
            }}
            placeholder="Buscar producto..."
            classNames={{
              inputWrapper:
                "bg-white border border-[#173e35]/30 shadow-none h-9 w-48",
            }}
          />
        </NavbarItem>

        <NavbarItem>
          <Badge
            content={cartCount}
            isInvisible={cartCount === 0}
            shape="circle"
            className="border-none bg-[#b5492a] text-[10px] font-bold text-white"
          >
            <Button
              isIconOnly
              variant="light"
              radius="full"
              onPress={() => onNavigate("cart")}
              aria-label={`Ver carrito, ${cartCount} productos`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5 text-[#173e35]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M6.5 8.5h11l1 12h-13l1-12Z" />
                <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
              </svg>
            </Button>
          </Badge>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="bg-[#f4f0e8] pt-6">
        <NavbarMenuItem>
          <button
            type="button"
            onClick={() => {
              onNavigate("home");
              setMenuOpen(false);
            }}
            className="w-full border-b border-[#173e35]/10 py-3.5 text-left text-sm font-semibold uppercase tracking-[0.16em]"
          >
            Tienda
          </button>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <button
            type="button"
            onClick={() => {
              onNavigate("cart");
              setMenuOpen(false);
            }}
            className="w-full border-b border-[#173e35]/10 py-3.5 text-left text-sm font-semibold uppercase tracking-[0.16em]"
          >
            Carrito ({cartCount})
          </button>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <a
            href="#footer"
            onClick={() => setMenuOpen(false)}
            className="block py-3.5 text-sm font-semibold uppercase tracking-[0.16em]"
          >
            Contacto
          </a>
        </NavbarMenuItem>
      </NavbarMenu>
    </NextUINavbar>
  );
}

function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
}: {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}) {
  return (
    <Card
      shadow="sm"
      radius="lg"
      className="flex flex-col justify-between border border-[#173e35]/15 bg-white"
    >
      <CardBody className="p-4">
        <div
          onClick={() => onSelectProduct(product)}
          className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-lg"
          style={{ backgroundColor: product.tone }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <Chip
            size="sm"
            className="absolute left-3 top-3 bg-[#fcfaf5]/95 text-[10px] font-bold uppercase tracking-[0.14em] text-[#173e35]"
          >
            {product.badge}
          </Chip>
          <Chip
            size="sm"
            color={product.inStock ? "success" : "danger"}
            className="absolute right-3 top-3 text-[10px] font-bold uppercase text-white"
          >
            {product.inStock ? "En stock" : "Agotado"}
          </Chip>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#173e35]/80">
              {product.category}
            </p>
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="mt-1 text-left font-serif text-[24px] leading-tight tracking-[-0.02em] text-[#173e35] hover:text-[#b5492a]"
            >
              {product.name}
            </button>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-[#173e35]">{product.price} €</p>
            <p className="text-[10px] text-[#173e35]/70">IVA incl.</p>
          </div>
        </div>
      </CardBody>

      <CardFooter className="flex flex-col gap-2 px-4 pb-4 pt-0">
        <Button
          fullWidth
          radius="full"
          isDisabled={!product.inStock}
          onPress={() => onAddToCart(product)}
          className={
            product.inStock
              ? "min-h-[44px] bg-[#173e35] text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b5492a]"
              : "min-h-[44px] bg-slate-200 text-xs font-bold uppercase text-slate-500"
          }
        >
          {product.inStock
            ? `Añadir al carrito · ${product.price} €`
            : "Sin stock disponible"}
        </Button>
        <Button
          fullWidth
          radius="full"
          variant="bordered"
          onPress={() => onSelectProduct(product)}
          className="min-h-[38px] border-[#173e35]/25 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#173e35] hover:bg-[#f4f0e8]"
        >
          Ver detalles
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function App() {
  const [view, setView] = useState<ViewState>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [detailQty, setDetailQty] = useState<number>(1);
  const [activeCategory, setActiveCategory] = useState<string>("TODOS");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [addedModalProduct, setAddedModalProduct] = useState<Product | null>(
    null
  );

  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "tomorrow">(
    "pickup"
  );
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [selectedCard, setSelectedCard] = useState("TARJETA 1 (•••• 4821)");
  const [checkoutError, setCheckoutError] = useState("");

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const shippingCost = deliveryMethod === "tomorrow" ? 4 : 0;
  const finalTotal = subtotal + shippingCost;

  const filteredProducts = products.filter((p) => {
    const matchesCat =
      activeCategory === "TODOS" || p.filterKey === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setDetailQty(1);
    setView("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    if (!product.inStock) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setAddedModalProduct(product);
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      (deliveryMethod === "tomorrow" && !deliveryAddress.trim()) ||
      !contactName.trim() ||
      !contactPhone.trim()
    ) {
      setCheckoutError(
        "Por favor, completa todos los datos obligatorios de entrega y contacto."
      );
      return;
    }
    setCheckoutError("");
    setView("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <NextUIProvider>
      <main className="min-h-screen bg-[#f4f0e8] text-[#173e35]">
        <AppNavbar
          cartCount={totalItems}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNavigate={(target) => {
            setView(target);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />

        {view === "home" && (
          <>
            <section
              className="relative mx-auto flex min-h-[560px] max-w-[1600px] items-center bg-cover bg-center px-6 py-14 sm:px-12 lg:px-[8vw]"
              style={{
                backgroundImage: `url('https://p4.wallpaperbetter.com/wallpaper/650/543/578/anime-one-piece-monochrome-back-wallpaper-preview.jpg')`,
              }}
            >
              <div className="absolute inset-0 bg-[#f4f0e8]/90 backdrop-blur-[1px]" />

              <div className="relative z-10 max-w-xl">
                <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b5492a]">
                  <span className="h-px w-9 bg-[#b5492a]" />
                  Todo al alcance de un click
                </p>
                <h1 className="font-serif text-[clamp(3.6rem,6.8vw,6.8rem)] leading-[0.82] tracking-[-0.05em]">
                  TU TIENDA DE ANIME
                  <span className="block italic text-[#b5492a]">EN VIGO.</span>
                </h1>
                <p className="mt-6 max-w-md text-[16px] leading-7 text-[#173e35]/85">
                  Ropa, funkos, mangas, accesorios y mucho más. Recogida gratis
                  en tienda o entrega en 24h.
                </p>
                <Button
                  radius="full"
                  size="lg"
                  onPress={() =>
                    document
                      .querySelector("#productos")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-8 bg-[#173e35] px-7 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-[#b5492a]"
                >
                  Explorar colección →
                </Button>
              </div>
            </section>

            <section
              id="productos"
              className="bg-[#fcfaf5] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
            >
              <div className="mx-auto max-w-[1400px]">
                <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#173e35]/20 pb-6 md:flex-row md:items-end">
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#b5492a]">
                      Catálogo Animevigo
                    </p>
                    <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                      Nuestros favoritos
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "TODOS", label: "Ver toda la tienda" },
                      { id: "FUNKOS", label: "Funkos" },
                      { id: "CAMISETAS", label: "Camisetas" },
                      { id: "MANGAS", label: "Mangas" },
                    ].map((cat) => (
                      <Button
                        key={cat.id}
                        size="sm"
                        radius="full"
                        variant={activeCategory === cat.id ? "solid" : "bordered"}
                        onPress={() => setActiveCategory(cat.id)}
                        className={
                          activeCategory === cat.id
                            ? "bg-[#173e35] text-xs font-bold uppercase tracking-[0.12em] text-white"
                            : "border-[#173e35]/25 bg-white text-xs font-bold uppercase tracking-[0.12em] text-[#173e35] hover:bg-[#f4f0e8]"
                        }
                      >
                        {cat.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelectProduct={handleOpenProduct}
                      onAddToCart={(p) => handleAddToCart(p, 1)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {view === "product" && (
          <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
            <Button
              variant="light"
              onPress={() => setView("home")}
              className="mb-6 px-0 text-xs font-bold uppercase tracking-[0.15em] text-[#173e35] hover:text-[#b5492a]"
            >
              ← Seguir explorando la tienda
            </Button>

            <Card className="border border-[#173e35]/15 bg-white p-6 md:p-10">
              <div className="grid gap-10 md:grid-cols-2">
                <div
                  className="aspect-square overflow-hidden rounded-xl"
                  style={{ backgroundColor: selectedProduct.tone }}
                >
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#b5492a]">
                        {selectedProduct.category}
                      </span>
                      <Chip
                        size="sm"
                        color={selectedProduct.inStock ? "success" : "danger"}
                        variant="flat"
                        className="font-bold uppercase"
                      >
                        {selectedProduct.inStock ? "● En stock" : "● Sin stock"}
                      </Chip>
                    </div>

                    <h1 className="mt-3 font-serif text-4xl tracking-[-0.03em]">
                      {selectedProduct.name}
                    </h1>
                    <p className="mt-2 text-sm text-amber-600">
                      {"★".repeat(selectedProduct.rating)}
                      {"☆".repeat(5 - selectedProduct.rating)}{" "}
                      <span className="text-[#173e35]/70">
                        (Valoración clientes)
                      </span>
                    </p>

                    <p className="mt-5 text-3xl font-bold text-[#173e35]">
                      {selectedProduct.price} €{" "}
                      <span className="text-xs font-normal uppercase text-[#173e35]/75">
                        IVA incluido
                      </span>
                    </p>

                    <p className="mt-5 text-sm leading-6 text-[#173e35]/85">
                      {selectedProduct.description}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-[#f4f0e8] p-3.5 text-center text-[11px] font-bold uppercase tracking-[0.1em]">
                      <div>🚚 Entrega 24h</div>
                      <div>🔄 Devolución 30d</div>
                      <div>🛡️ Garantía oficial</div>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#173e35]/15 pt-6">
                    {selectedProduct.inStock ? (
                      <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="flex h-12 items-center justify-between rounded-full border border-[#173e35]/30 px-4 sm:w-36">
                          <button
                            type="button"
                            onClick={() =>
                              setDetailQty((q) => Math.max(1, q - 1))
                            }
                            className="text-lg font-bold"
                          >
                            −
                          </button>
                          <span className="font-bold">{detailQty}</span>
                          <button
                            type="button"
                            onClick={() => setDetailQty((q) => q + 1)}
                            className="text-lg font-bold"
                          >
                            +
                          </button>
                        </div>
                        <Button
                          radius="full"
                          size="lg"
                          onPress={() =>
                            handleAddToCart(selectedProduct, detailQty)
                          }
                          className="flex-1 bg-[#173e35] text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b5492a]"
                        >
                          Añadir al carrito ·{" "}
                          {selectedProduct.price * detailQty} €
                        </Button>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[#b91c1c]/30 bg-[#b91c1c]/5 p-4 text-sm">
                        <p className="font-bold text-[#b91c1c]">
                          Este artículo está temporalmente agotado.
                        </p>
                        <Button
                          size="sm"
                          radius="full"
                          onPress={() => setView("home")}
                          className="mt-3 bg-[#173e35] text-xs font-bold uppercase tracking-[0.14em] text-white"
                        >
                          Ver productos disponibles
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            <div className="mt-14">
              <h2 className="mb-6 font-serif text-3xl">Productos similares</h2>
              <div className="grid gap-6 sm:grid-cols-3">
                {products
                  .filter((p) => p.id !== selectedProduct.id)
                  .slice(0, 3)
                  .map((sim) => (
                    <ProductCard
                      key={sim.id}
                      product={sim}
                      onSelectProduct={handleOpenProduct}
                      onAddToCart={(p) => handleAddToCart(p, 1)}
                    />
                  ))}
              </div>
            </div>
          </section>
        )}

        {view === "cart" && (
          <section className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8">
            <div className="mb-8 flex items-center justify-between">
              <h1 className="font-serif text-4xl">Tu Carrito</h1>
              <Button
                variant="light"
                onPress={() => setView("home")}
                className="text-xs font-bold uppercase tracking-[0.14em] underline"
              >
                Seguir comprando
              </Button>
            </div>

            {cart.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-lg">Tu carrito está vacío.</p>
                <Button
                  radius="full"
                  onPress={() => setView("home")}
                  className="mx-auto mt-5 bg-[#173e35] px-6 text-xs font-bold uppercase tracking-[0.15em] text-white"
                >
                  Explorar tienda
                </Button>
              </Card>
            ) : (
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                  {cart.map(({ product, quantity }) => (
                    <Card
                      key={product.id}
                      className="border border-[#173e35]/15 bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="size-20 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-[11px] font-bold uppercase text-[#173e35]/70">
                              {product.category}
                            </p>
                            <h3 className="font-serif text-xl">
                              {product.name}
                            </h3>
                            <p className="text-sm font-semibold">
                              {product.price} € / ud.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center rounded-full border border-[#173e35]/30 px-3 py-1">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, -1)}
                              className="px-2 font-bold"
                            >
                              −
                            </button>
                            <span className="px-2 text-sm font-bold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, 1)}
                              className="px-2 font-bold"
                            >
                              +
                            </button>
                          </div>
                          <p className="w-16 text-right font-bold">
                            {product.price * quantity} €
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <Card className="h-fit border border-[#173e35]/15 bg-white p-6">
                  <h2 className="border-b border-[#173e35]/15 pb-3 text-xs font-bold uppercase tracking-[0.16em]">
                    Resumen del pedido
                  </h2>
                  <div className="mt-4 space-y-2 text-sm">
                    {cart.map(({ product, quantity }) => (
                      <div key={product.id} className="flex justify-between">
                        <span>
                          {product.name} ({quantity} ud.)
                        </span>
                        <span className="font-semibold">
                          {product.price * quantity} €
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-[#173e35]/15 pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>SUBTOTAL</span>
                      <span>{subtotal} € IVA incl.</span>
                    </div>

                    <Button
                      fullWidth
                      radius="full"
                      size="lg"
                      onPress={() => {
                        setView("checkout");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="mt-5 bg-[#173e35] text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b5492a]"
                    >
                      Tramitar pedido →
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </section>
        )}

        {view === "checkout" && (
          <section className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8">
            <Button
              variant="light"
              onPress={() => setView("cart")}
              className="mb-6 px-0 text-xs font-bold uppercase tracking-[0.15em] text-[#173e35] hover:text-[#b5492a]"
            >
              ← Volver al carrito
            </Button>

            <form
              onSubmit={handleConfirmPayment}
              className="grid gap-8 lg:grid-cols-3"
            >
              <div className="space-y-6 lg:col-span-2">
                <Card className="border border-[#173e35]/15 bg-white p-6">
                  <h2 className="mb-4 font-serif text-2xl">1. Método de entrega</h2>
                  <RadioGroup
                    value={deliveryMethod}
                    onValueChange={(val) =>
                      setDeliveryMethod(val as "pickup" | "tomorrow")
                    }
                  >
                    <Radio value="pickup">
                      Recogida en tienda ANIMEVIGO (Gratis)
                    </Radio>
                    <Radio value="tomorrow">
                      Entrega a domicilio 24h en Vigo (+4 €)
                    </Radio>
                  </RadioGroup>

                  <div className="mt-6 space-y-4">
                    <Input
                      label="Nombre y apellidos"
                      placeholder="Ej. Luciana Pérez"
                      value={contactName}
                      onValueChange={setContactName}
                      isRequired
                    />
                    <Input
                      label="Teléfono de contacto"
                      placeholder="Ej. 600 123 456"
                      value={contactPhone}
                      onValueChange={setContactPhone}
                      isRequired
                    />
                    {deliveryMethod === "tomorrow" && (
                      <Input
                        label="Dirección de entrega en Vigo"
                        placeholder="Calle, número, piso..."
                        value={deliveryAddress}
                        onValueChange={setDeliveryAddress}
                        isRequired
                      />
                    )}
                  </div>
                </Card>

                <Card className="border border-[#173e35]/15 bg-white p-6">
                  <h2 className="mb-4 font-serif text-2xl">2. Método de pago</h2>
                  <RadioGroup
                    value={selectedCard}
                    onValueChange={setSelectedCard}
                  >
                    <Radio value="TARJETA 1 (•••• 4821)">
                      TARJETA 1 (•••• 4821)
                    </Radio>
                    <Radio value="TARJETA 2 (•••• 9014)">
                      TARJETA 2 (•••• 9014)
                    </Radio>
                  </RadioGroup>
                </Card>
              </div>

              <Card className="h-fit border border-[#173e35]/15 bg-white p-6">
                <h2 className="border-b border-[#173e35]/15 pb-3 text-xs font-bold uppercase tracking-[0.16em]">
                  Resumen final
                </h2>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{subtotal} €</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Envío</span>
                    <span>{shippingCost === 0 ? "Gratis" : `${shippingCost} €`}</span>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#173e35]/15 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>TOTAL</span>
                    <span>{finalTotal} € IVA incl.</span>
                  </div>

                  {checkoutError && (
                    <p className="mt-3 rounded-lg bg-[#b91c1c]/10 p-2.5 text-xs font-semibold text-[#b91c1c]">
                      {checkoutError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    fullWidth
                    radius="full"
                    size="lg"
                    className="mt-5 bg-[#173e35] text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b5492a]"
                  >
                    Confirmar y pagar · {finalTotal} €
                  </Button>
                </div>
              </Card>
            </form>
          </section>
        )}

        {view === "confirmation" && (
          <section className="mx-auto max-w-[680px] px-5 py-16 text-center">
            <Card className="border border-[#173e35]/15 bg-white p-10">
              <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#15803d] text-2xl text-white">
                ✓
              </span>
              <h1 className="mt-5 font-serif text-4xl">¡Compra realizada!</h1>
              <p className="mt-3 text-sm text-[#173e35]/80">
                Gracias, <strong>{contactName}</strong>. Hemos registrado tu
                pedido por un total de{" "}
                <strong>{finalTotal} € IVA incluido</strong> (
                {deliveryMethod === "tomorrow"
                  ? `Entrega mañana en ${deliveryAddress}`
                  : "Recogida en tienda ANIMEVIGO"}
                ).
              </p>
              <Button
                radius="full"
                size="lg"
                onPress={() => {
                  setCart([]);
                  setView("home");
                }}
                className="mx-auto mt-8 bg-[#173e35] px-8 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b5492a]"
              >
                Volver a la portada
              </Button>
            </Card>
          </section>
        )}

        <Modal
          isOpen={!!addedModalProduct}
          onClose={() => setAddedModalProduct(null)}
        >
          <ModalContent className="bg-white p-2 text-[#173e35]">
            <ModalHeader className="flex flex-col gap-1">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#15803d]">
                ✓ Producto añadido al carrito
              </span>
              <h3 className="font-serif text-2xl">
                {addedModalProduct?.name}
              </h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-sm text-[#173e35]/80">
                Subtotal actual en el carrito: <strong>{subtotal} €</strong>
              </p>
            </ModalBody>
            <ModalFooter className="flex gap-3">
              <Button
                fullWidth
                radius="full"
                variant="bordered"
                onPress={() => setAddedModalProduct(null)}
                className="border-[#173e35] text-xs font-bold uppercase tracking-[0.14em] text-[#173e35]"
              >
                Seguir explorando
              </Button>
              <Button
                fullWidth
                radius="full"
                onPress={() => {
                  setAddedModalProduct(null);
                  setView("cart");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-[#173e35] text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b5492a]"
              >
                Ir al carrito
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        <footer
          id="footer"
          className="mt-16 bg-[#173e35] px-6 py-12 text-[#f4f0e8] sm:px-10"
        >
          <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-serif text-4xl">ANIMEVIGO</p>
              <p className="mt-3 text-xs text-white/75">
                El mundo del anime en un solo lugar · Vigo.
              </p>
            </div>
            <div className="flex gap-7 text-xs font-bold uppercase tracking-[0.16em] text-white/85">
              <a href="#">Instagram</a>
              <a href="#">Envíos</a>
              <a href="#">Ayuda</a>
            </div>
            <p className="text-xs uppercase tracking-[0.13em] text-white/65">
              © 2026 Animevigo
            </p>
          </div>
        </footer>
      </main>
    </NextUIProvider>
  );
}