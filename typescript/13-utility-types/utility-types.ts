interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  createdAt: Date;
}

// 수정 API: 일부 필드만 보내도 됨
type UpdateProduct = Partial<Omit<Product, 'id' | 'createdAt'>>;

// 목록 카드에 필요한 필드만
type ProductCard = Pick<Product, 'id' | 'name' | 'price'>;

// 생성 API: id, createdAt은 서버에서
type CreateProduct = Omit<Product, 'id' | 'createdAt'>;

// 상태별 메시지 매핑
type Status = 'pending' | 'paid' | 'canceled';
const statusLabel: Record<Status, string> = {
  pending: '결제 대기',
  paid: '결제 완료',
  canceled: '취소',
};

const update: UpdateProduct = { price: 9900 };
const card: ProductCard = { id: 1, name: '티셔츠', price: 29000 };
const create: CreateProduct = { name: '모자', price: 19000, description: '' };
console.log(update, card, create, statusLabel.paid);
