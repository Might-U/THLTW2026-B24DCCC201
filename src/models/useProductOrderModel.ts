import { useState, useEffect } from 'react';

export default function useProductOrderModel() {
  // Khởi tạo Sản phẩm từ localStorage hoặc data mẫu
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
      { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
      { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
      // ... thêm data mẫu vào đây
    ];
  });

  // Khởi tạo Đơn hàng
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Lưu vào localStorage mỗi khi có thay đổi
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [products, orders]);

  // Hàm xử lý kho khi đổi trạng thái đơn hàng
  const handleStockChange = (orderProducts: any[], type: 'decrease' | 'increase') => {
    setProducts((prev: any[]) => prev.map(p => {
      const orderItem = orderProducts.find(op => op.productId === p.id);
      if (orderItem) {
        return {
          ...p,
          quantity: type === 'decrease' ? p.quantity - orderItem.quantity : p.quantity + orderItem.quantity
        };
      }
      return p;
    }));
  };

  return { products, setProducts, orders, setOrders, handleStockChange };
}