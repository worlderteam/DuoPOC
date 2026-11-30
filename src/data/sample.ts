export type Message = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  body: string;
};

export const MESSAGES: Message[] = Array.from({ length: 40 }, (_, index) => {
  const n = index + 1;
  return {
    id: String(n),
    from: ['Ayu', 'Budi', 'Citra', 'Dewi', 'Eko'][index % 5],
    subject: `Project update #${n}`,
    preview: 'Quick status on the iPhone Duo work and next steps.',
    body:
      'This is a sample message used to test the master-detail layout. ' +
      'Fold and unfold the simulator while this screen is open: the list keeps its scroll, ' +
      'and the reply draft below is kept in a store so it survives the fold.',
  };
});

export type Product = { id: string; name: string; price: string };

export const PRODUCTS: Product[] = Array.from({ length: 30 }, (_, index) => ({
  id: String(index + 1),
  name: `Product ${index + 1}`,
  price: `Rp ${(index + 1) * 25}.000`,
}));
