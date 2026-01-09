import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: '무선 이어폰',
      price: 89000,
      image: 'https://i.namu.wiki/i/WQv56_vdy7OoTYGWsRhfHjDqTSDOIn4xAQF0MOtLOYxwp-ZWPoZLjvRsj77CPmjtsseu35fp6Q0QLBZHeXkMnQ.webp',
      category: '전자기기'
    },
    {
      id: 2,
      name: '노트북 스탠드',
      price: 35000,
      image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQym3JEe0LjxT-9yemHltJJdif15WXo65snEuAqjgXKBQD3xpuRk2en0wOhO7EhVX73rZhJLSww-8IUxuuhWcgx4Zb_AlXPX6O4EnYhSqRvCnTg0cbbv3ciPSOmmOXKXXkV18Zp7DQ&usqp=CAc',
      category: '액세서리'
    },
    {
      id: 3,
      name: '기계식 키보드',
      price: 125000,
      image: 'https://d1q3zw97enxzq2.cloudfront.net/images/K65_PLUS_WIRELESS_14_2.width-1000.format-webp.webp',
      category: '전자기기'
    },
    {
      id: 4,
      name: '무선 마우스',
      price: 45000,
      image: 'https://i.namu.wiki/i/_Nvf_bjupCj3E9CnjrAz_PxVjG-QzdQl0xqCZX57tqB4dOB_ZHBUlETvaYDUMdGSWkU9xGb1qkqPxcLi64SYTK3QOf28WXprwMzytVe4a0ryVcqRu_tMUGvxN3NqlTEwLZ0knn6GrryrkGnKbaokmg.webp',
      category: '전자기기'
    },
    {
      id: 5,
      name: '모니터 암',
      price: 78000,
      image: 'https://i.namu.wiki/i/VNL5Rdbt84FWmLzpD5Wj-J7OFrZSYsmmyyT78hUKl79BrkPwcrzCqlGy1Z_XI5UUdH6i4OP2c6EddAmCCHdWkVCbJ6MikVO_5hgUaMVUBj0Yg5zZpzRhoirTvcg8JqB7armp41UcHxgTmbRh0yWbMg.webp',
      category: '액세서리'
    },
    {
      id: 6,
      name: '책상 정리함',
      price: 28000,
      image: 'https://item.elandrs.com/r/image/item/2023-06-30/bba34fe0-cda2-4846-bff1-1be0478a7cba.jpg',
      category: '인테리어'
    }
  ];

  // 장바구니에 상품 추가
  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // 수량 증가
  const handleIncrease = (productId) => {
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  // 수량 감소
  const handleDecrease = (productId) => {
    const item = cart.find(item => item.id === productId);
    
    if (item.quantity === 1) {
      handleRemove(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ));
    }
  };

  // 장바구니에서 삭제
  const handleRemove = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  return (
    <div className="App">
      <Header cartCount={cart.length} />
      
      <div className="main-content">
        <ProductList 
          products={products} 
          cart={cart}
          onAddToCart={handleAddToCart} 
        />
        <Cart 
          cart={cart}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
      </div>
    </div>
  );
}

export default App;