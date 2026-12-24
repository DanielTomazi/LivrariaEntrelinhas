import { useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, CreditCard, Loader2, Lock, MapPin, QrCode, ShoppingBag, Truck } from 'lucide-react';
import { Link } from 'react-router';
import { EmptyState } from '@/components/ui/EmptyState';
import { Field } from '@/components/ui/Field';
import { useCart } from '@/features/cart/CartContext';
import { calculateTotals, PIX_DISCOUNT, round, shippingOptions, type Totals } from '@/features/cart/pricing';
import { CardPreview } from '@/features/checkout/CardPreview';
import { Confetti } from '@/features/checkout/Confetti';
import { emptyCheckout, stepValidators, type CheckoutData, type CheckoutErrors } from '@/features/checkout/validation';
import { useCep } from '@/features/shipping/useCep';
import type { CartItem } from '@/types';
import { formatPrice } from '@/utils/format';
import { maskCard, maskCep, maskExpiry, maskPhone } from '@/utils/masks';
import { detectCardBrand } from '@/utils/validation';
import { OrderSummary } from './OrderSummary';
import styles from './CheckoutPage.module.css';

const steps = ['Identificação', 'Entrega', 'Pagamento', 'Revisão'];

const masks: Partial<Record<keyof CheckoutData, (value: string) => string>> = {
  phone: maskPhone,
  cep: maskCep,
  cardNumber: maskCard,
  cardExpiry: maskExpiry,
  cardCvv: (value) => value.replace(/\D/g, '').slice(0, 4),
  state: (value) => value.replace(/[^a-zA-Z]/g, '').slice(0, 2).toUpperCase(),
  cardName: (value) => value.toUpperCase(),
};

interface PlacedOrder {
  number: string;
  items: CartItem[];
  totals: Totals;
  pixDiscount: number;
  data: CheckoutData;
}

export default function CheckoutPage() {
  const { items, subtotal, coupon, clear } = useCart();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<CheckoutData>(emptyCheckout);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [cvvFocused, setCvvFocused] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const { status: cepStatus, address } = useCep(data.cep);

  // Preenche o endereço automaticamente quando o ViaCEP responde (ajuste durante a renderização)
  const [filledFrom, setFilledFrom] = useState(address);
  if (address && address !== filledFrom) {
    setFilledFrom(address);
    setData((current) => ({ ...current, street: address.street, district: address.district, city: address.city, state: address.state }));
    setErrors((current) => ({ ...current, cep: undefined, street: undefined, district: undefined, city: undefined, state: undefined }));
  }

  const shipping = shippingOptions.find((option) => option.id === data.shipping) ?? shippingOptions[0];
  const totals = useMemo(() => calculateTotals(subtotal, coupon, shipping), [subtotal, coupon, shipping]);
  const pixDiscount = data.payment === 'pix' ? round(totals.total * PIX_DISCOUNT) : 0;

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = event.target.name as keyof CheckoutData;
    const value = masks[name]?.(event.target.value) ?? event.target.value;
    setData((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const field = (name: keyof CheckoutData) => ({ name, value: data[name], onChange, error: errors[name] });

  const next = (event: FormEvent) => {
    event.preventDefault();
    const validate = stepValidators[step];
    const found = validate ? validate(data) : {};
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(first)?.focus();
      return;
    }
    if (step < steps.length - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      placeOrder();
    }
  };

  const placeOrder = async () => {
    setPlacing(true);
    await new Promise((resolve) => setTimeout(resolve, 1600));
    setOrder({ number: `EL-${Date.now().toString().slice(-6)}`, items, totals, pixDiscount, data });
    clear();
    setPlacing(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (order) return <OrderConfirmation order={order} />;

  if (items.length === 0) {
    return (
      <div className={`container ${styles.emptyPage}`}>
        <title>Checkout | Livraria Entrelinhas</title>
        <EmptyState
          icon={ShoppingBag}
          title="Sua sacola está vazia"
          description="Adicione alguns livros à sacola para finalizar a compra."
          action={
            <Link to="/catalogo" className="btn btn--primary">
              Explorar catálogo
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <title>Checkout | Livraria Entrelinhas</title>
      <div className="container">
        <header className={styles.header}>
          <h1>Finalizar compra</h1>
          <p className={styles.secure}>
            <Lock size={15} /> Ambiente seguro
          </p>
        </header>

        <ol className={styles.steps} aria-label="Etapas do checkout">
          {steps.map((label, index) => (
            <li key={label} className={`${index === step ? styles.current : ''} ${index < step ? styles.done : ''}`} aria-current={index === step ? 'step' : undefined}>
              <button type="button" onClick={() => index < step && setStep(index)} disabled={index >= step}>
                <span className={styles.stepNumber}>{index < step ? <Check size={14} strokeWidth={3} /> : index + 1}</span>
                <span className={styles.stepLabel}>{label}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className={styles.layout}>
          <form className={styles.form} onSubmit={next} noValidate>
            {step === 0 && (
              <fieldset className={styles.panel} key="identidade">
                <legend>Seus dados</legend>
                <p className={styles.panelText}>Usaremos estes dados para enviar a confirmação e atualizações do pedido.</p>
                <div className={styles.grid}>
                  <Field label="Nome completo" autoComplete="name" placeholder="Ana Souza" className={styles.full} {...field('name')} />
                  <Field label="E-mail" type="email" autoComplete="email" placeholder="voce@email.com" {...field('email')} />
                  <Field label="Celular" type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 91234-5678" {...field('phone')} />
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset className={styles.panel} key="entrega">
                <legend>Endereço de entrega</legend>
                <p className={styles.panelText}>Digite o CEP e preenchemos o restante para você.</p>
                <div className={styles.grid}>
                  <Field
                    label="CEP"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="00000-000"
                    adornment={cepStatus === 'loading' ? <Loader2 size={17} className={styles.spin} /> : cepStatus === 'success' ? <Check size={17} className={styles.ok} /> : <MapPin size={17} />}
                    hint={cepStatus === 'error' ? 'CEP não encontrado. Preencha o endereço manualmente.' : undefined}
                    {...field('cep')}
                  />
                  <Field label="Rua" autoComplete="address-line1" className={styles.wide} {...field('street')} />
                  <Field label="Número" inputMode="numeric" {...field('number')} />
                  <Field label="Complemento (opcional)" placeholder="Apto, bloco..." className={styles.wide} {...field('complement')} />
                  <Field label="Bairro" {...field('district')} />
                  <Field label="Cidade" autoComplete="address-level2" className={styles.wide} {...field('city')} />
                  <Field label="UF" autoComplete="address-level1" placeholder="SP" {...field('state')} />
                </div>

                <p className={styles.subLegend}>
                  <Truck size={17} /> Forma de entrega
                </p>
                <div className={styles.options}>
                  {shippingOptions.map((option) => {
                    const cost = calculateTotals(subtotal, coupon, option).shipping;
                    return (
                      <label key={option.id} className={`${styles.option} ${data.shipping === option.id ? styles.optionActive : ''}`}>
                        <input type="radio" name="shipping" value={option.id} checked={data.shipping === option.id} onChange={onChange} />
                        <span className={styles.radio} aria-hidden="true" />
                        <span className={styles.optionText}>
                          <strong>{option.label}</strong>
                          <small>{option.eta}</small>
                        </span>
                        <span className={cost === 0 ? styles.free : styles.optionPrice}>{cost === 0 ? 'Grátis' : formatPrice(cost)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset className={styles.panel} key="pagamento">
                <legend>Pagamento</legend>
                <p className={styles.demo}>
                  <Lock size={15} /> Ambiente de demonstração: nenhum pagamento é processado e os dados do cartão não saem do seu navegador. Para testar, use o número
                  4111 1111 1111 1111.
                </p>
                <div className={styles.options}>
                  <label className={`${styles.option} ${data.payment === 'pix' ? styles.optionActive : ''}`}>
                    <input type="radio" name="payment" value="pix" checked={data.payment === 'pix'} onChange={onChange} />
                    <span className={styles.radio} aria-hidden="true" />
                    <QrCode size={20} />
                    <span className={styles.optionText}>
                      <strong>Pix</strong>
                      <small>Aprovação imediata · 5% de desconto</small>
                    </span>
                  </label>
                  <label className={`${styles.option} ${data.payment === 'cartao' ? styles.optionActive : ''}`}>
                    <input type="radio" name="payment" value="cartao" checked={data.payment === 'cartao'} onChange={onChange} />
                    <span className={styles.radio} aria-hidden="true" />
                    <CreditCard size={20} />
                    <span className={styles.optionText}>
                      <strong>Cartão de crédito</strong>
                      <small>Em até 3x sem juros</small>
                    </span>
                  </label>
                </div>

                {data.payment === 'cartao' && (
                  <div className={styles.card}>
                    <CardPreview number={data.cardNumber} name={data.cardName} expiry={data.cardExpiry} cvv={data.cardCvv} flipped={cvvFocused} />
                    <div className={styles.grid}>
                      <Field
                        label="Número do cartão"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="0000 0000 0000 0000"
                        className={styles.full}
                        adornment={<span className={styles.brand}>{detectCardBrand(data.cardNumber) === 'desconhecida' ? '' : detectCardBrand(data.cardNumber)}</span>}
                        {...field('cardNumber')}
                      />
                      <Field label="Nome impresso no cartão" autoComplete="cc-name" className={styles.full} {...field('cardName')} />
                      <Field label="Validade" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" {...field('cardExpiry')} />
                      <Field
                        label="CVV"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        placeholder="123"
                        onFocus={() => setCvvFocused(true)}
                        onBlur={() => setCvvFocused(false)}
                        {...field('cardCvv')}
                      />
                      <div className={`${styles.full} ${styles.selectField}`}>
                        <label htmlFor="installments">Parcelas</label>
                        <select id="installments" name="installments" value={data.installments} onChange={onChange}>
                          {[1, 2, 3].map((count) => (
                            <option key={count} value={count}>
                              {count}x de {formatPrice(totals.total / count)} sem juros
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </fieldset>
            )}

            {step === 3 && (
              <fieldset className={styles.panel} key="revisao">
                <legend>Revise seu pedido</legend>
                <div className={styles.review}>
                  <ReviewBlock title="Dados" onEdit={() => setStep(0)}>
                    {data.name}
                    <br />
                    {data.email} · {data.phone}
                  </ReviewBlock>
                  <ReviewBlock title="Entrega" onEdit={() => setStep(1)}>
                    {data.street}, {data.number}
                    {data.complement && ` · ${data.complement}`}
                    <br />
                    {data.district}, {data.city} - {data.state} · {data.cep}
                    <br />
                    {shipping.label} ({shipping.eta})
                  </ReviewBlock>
                  <ReviewBlock title="Pagamento" onEdit={() => setStep(2)}>
                    {data.payment === 'pix'
                      ? `Pix com 5% de desconto: ${formatPrice(totals.total - pixDiscount)}`
                      : `Cartão final ${data.cardNumber.slice(-4)} em ${data.installments}x de ${formatPrice(totals.total / Number(data.installments))}`}
                  </ReviewBlock>
                </div>
              </fieldset>
            )}

            <div className={styles.actions}>
              {step > 0 ? (
                <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={17} /> Voltar
                </button>
              ) : (
                <Link to="/catalogo" className="btn btn--ghost">
                  <ArrowLeft size={17} /> Continuar comprando
                </Link>
              )}
              <button type="submit" className="btn btn--accent" disabled={placing}>
                {placing ? (
                  <>
                    <Loader2 size={17} className={styles.spin} /> Processando...
                  </>
                ) : step === steps.length - 1 ? (
                  <>
                    <Lock size={16} /> Confirmar pedido
                  </>
                ) : (
                  <>
                    Continuar <ArrowRight size={17} />
                  </>
                )}
              </button>
            </div>
          </form>

          <aside className={styles.aside}>
            <OrderSummary items={items} totals={totals} pixDiscount={pixDiscount} />
          </aside>
        </div>
      </div>
    </div>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <div className={styles.reviewBlock}>
      <div className={styles.reviewHead}>
        <h3>{title}</h3>
        <button type="button" onClick={onEdit}>
          Editar
        </button>
      </div>
      <p>{children}</p>
    </div>
  );
}

function OrderConfirmation({ order }: { order: PlacedOrder }) {
  const firstName = order.data.name.split(' ')[0];
  return (
    <div className={`container ${styles.success}`}>
      <title>Pedido confirmado | Livraria Entrelinhas</title>
      <Confetti />
      <span className={styles.successIcon}>
        <Check size={34} strokeWidth={2.5} />
      </span>
      <p className="eyebrow">Pedido {order.number}</p>
      <h1>Obrigado, {firstName}!</h1>
      <p className={styles.successText}>
        Seu pedido foi confirmado e já está sendo preparado com carinho. Enviamos os detalhes para <strong>{order.data.email}</strong>.
      </p>

      {order.data.payment === 'pix' && (
        <div className={styles.pix}>
          <PixCode seed={order.number} />
          <div>
            <h3>Pague com Pix</h3>
            <p>Escaneie o código no app do seu banco. Ele é válido por 30 minutos.</p>
            <p className={styles.pixValue}>{formatPrice(order.totals.total - order.pixDiscount)}</p>
          </div>
        </div>
      )}

      <div className={styles.successSummary}>
        <OrderSummary items={order.items} totals={order.totals} pixDiscount={order.pixDiscount} editable={false} />
      </div>

      <Link to="/catalogo" className="btn btn--primary">
        Continuar explorando
      </Link>
    </div>
  );
}

/** QR Code ilustrativo gerado a partir do número do pedido (não é um Pix real). */
function PixCode({ seed }: { seed: string }) {
  const size = 25;
  let hash = [...seed].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 17);
  const random = () => {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    return hash / 2 ** 32;
  };
  const finder = (x: number, y: number) =>
    [
      [0, 0],
      [size - 7, 0],
      [0, size - 7],
    ].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  const finderOn = (x: number, y: number) => {
    const local = [
      [0, 0],
      [size - 7, 0],
      [0, size - 7],
    ].find(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7)!;
    const dx = x - local[0];
    const dy = y - local[1];
    return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
  };

  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (finder(x, y) ? finderOn(x, y) : random() > 0.52) cells.push({ x, y });
    }
  }

  return (
    <svg className={styles.qr} viewBox={`-2 -2 ${size + 4} ${size + 4}`} role="img" aria-label="QR Code ilustrativo do Pix">
      <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="#fff" />
      {cells.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill="#1f1a17" />
      ))}
    </svg>
  );
}
