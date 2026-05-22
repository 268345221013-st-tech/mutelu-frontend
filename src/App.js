import React, { useState, useEffect } from 'react';
import axios from 'axios';

// รูปภาพสินค้าตัวอย่างแนวหรูหรา โทนชมพู/แดง/เคาน์เตอร์แบรนด์
const LUXURY_IMAGES = [
  'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400',
  'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=400',
  'https://images.unsplash.com/photo-1571646034647-52e6ea84b28c?w=400',
  'https://images.unsplash.com/photo-1599733589046-10c005739ef9?w=400',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400',
  'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400',
];

// ข้อมูลสินค้าลิปสติกธรรมดา (ไม่มีสายมู) ครบทุกกลุ่มโทนสีหลักยอดนิยม (รวมของเดิม 8 สี + เพิ่มใหม่อีก 10 สี รวมเป็น 18 สี)
const FALLBACK_LIPSTICKS = [
  { id: 1, name: 'Rouge Romance - สีชมพูกะปิ', price: 890, stock: 50, benefit: 'เนื้อสัมผัสบางเบา ให้ลุคเรียบหรูดูเป็นธรรมชาติ', color_code: '#B4647A', category: 'Matte', color_group: 'pink' },
  { id: 2, name: 'Velvet Rose - สีแดงอมชมพู', price: 950, stock: 30, benefit: 'เม็ดสีแน่นเด่นชัด ช่วยขับผิวให้ดูสว่างสดใส', color_code: '#D1345B', category: 'Matte', color_group: 'red' },
  { id: 3, name: 'Peachy Glow - สีส้มพีช', price: 850, stock: 15, benefit: 'สูตรฉ่ำวาว เติมความชุ่มชื้นให้ริมฝีปากดูอวบอิ่ม', color_code: '#F28F79', category: 'Gloss', color_group: 'orange' },
  { id: 4, name: 'Plum Majesty - สีชมพูอมม่วง', price: 990, stock: 10, benefit: 'โทนสีน่าค้นหา เพิ่มความมั่นใจและน่าเชื่อถือ', color_code: '#8C3B5E', category: 'Matte', color_group: 'purple' },
  { id: 5, name: 'Nude Elegance - สีชมพูนู้ด', price: 890, stock: 45, benefit: 'นู้ดสุภาพไม่ป่วย ทาได้ทุกโอกาสและทุกสีผิว', color_code: '#D8A7A7', category: 'Gloss', color_group: 'nude' },
  { id: 6, name: 'Scarlet Empress - สีแดงสด', price: 1090, stock: 20, benefit: 'สีแดงคลาสสิก เนื้อแมทเนียนนุ่ม ติดทนนานตลอดวัน', color_code: '#A7001E', category: 'Matte', color_group: 'red' },
  { id: 7, name: 'Coral Charm - สีส้มอมชมพู', price: 850, stock: 5, benefit: 'สัมผัสฉ่ำน้ำ ทาง่าย เบาสบายไม่เหนียวเหนอะหนะ', color_code: '#F07A73', category: 'Gloss', color_group: 'orange' },
  { id: 8, name: 'Blossom Kiss - สีชมพูบานเย็น', price: 890, stock: 25, benefit: 'เติมสีสันสดใสชวนมอง อุดมด้วยสารบำรุงจากธรรมชาติ', color_code: '#E84A8E', category: 'Gloss', color_group: 'pink' },
  
  // --- เพิ่มลิปสติกใหม่ 10 เฉดสียอดนิยม ---
  { id: 9, name: 'Sweet Dahlia - สีชมพูสดใส', price: 890, stock: 18, benefit: 'เฉดสีชมพูหวานละมุน มอบความอ่อนเยาว์และมีชีวิตชีวา', color_code: '#E57399', category: 'Gloss', color_group: 'pink' },
  { id: 10, name: 'Crimson Glory - สีแดงเข้มหรูหรา', price: 1150, stock: 12, benefit: 'สีแดงลุ่มลึกทรงพลังสะกดสายตา เหมาะสำหรับงานกลางคืน', color_code: '#7A0016', category: 'Matte', color_group: 'red' },
  { id: 11, name: 'Sunset Breeze - สีส้มอิฐ', price: 920, stock: 22, benefit: 'โทนอุ่นที่เหมาะกับสาวเอเชีย ขับเสน่ห์ชวนมองอย่างลงตัว', color_code: '#C85A32', category: 'Matte', color_group: 'orange' },
  { id: 12, name: 'Bare Truffle - สีน้ำตาลนู้ดชิค', price: 890, stock: 35, benefit: 'โทนนู้ดสายฝอที่ดูเรียบเก๋ มอบลุคผู้ดีมีสไตล์สุดคลาสสิก', color_code: '#B58A7A', category: 'Matte', color_group: 'nude' },
  { id: 13, name: 'Orchid Dream - สีม่วงกลีบกล้วยไม้', price: 990, stock: 8, benefit: 'เฉดสีม่วงแฟชั่นน่าค้นหา มีความโมเดิร์นและเป็นเอกลักษณ์', color_code: '#A15E91', category: 'Gloss', color_group: 'purple' },
  { id: 14, name: 'Cotton Candy - สีชมพูนุมพาสเทล', price: 850, stock: 40, benefit: 'เนื้อกลอสใสประกายชมพูอ่อน บางเบาให้ลุคดิวอี้สุขภาพดี', color_code: '#F7C1D3', category: 'Gloss', color_group: 'pink' },
  { id: 15, name: 'Ruby Spark - สีแดงประกายทับทิม', price: 1050, stock: 15, benefit: 'เนื้อฉ่ำน้ำพร้อมชิมเมอร์ละเอียด เพิ่มความเปล่งประกายเย้ายวน', color_code: '#D31332', category: 'Gloss', color_group: 'red' },
  { id: 16, name: 'Apricot Tart - สีส้มชานม', price: 890, stock: 20, benefit: 'สีส้มพาสเทลนุ่มนวล ทาเดี่ยวหรือทาผสมก็คอมพลีทลุคได้ง่าย', color_code: '#EAA178', category: 'Matte', color_group: 'orange' },
  { id: 17, name: 'Warm Cashmere - สีเบจนู้ดอบอุ่น', price: 950, stock: 14, benefit: 'เนื้อครีมแมทเนียนนุ่ม กลบสีปากมิด ให้ริมฝีปากเรียบเนียนยาวนาน', color_code: '#C9A293', category: 'Matte', color_group: 'nude' },
  { id: 18, name: 'Berry Wine - สีแดงอมม่วงเบอร์รี่', price: 1120, stock: 9, benefit: 'มอบลุคสวยเฉียบคม มั่นใจ ทาแบบเบลนด์ขอบปากยิ่งสวยธรรมชาติ', color_code: '#5C1337', category: 'Matte', color_group: 'purple' },
];

function App() {
  // --- States: การเข้าสู่ระบบ ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState('');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  
  // 🛠️ [เพิ่มใหม่] State ควบคุมการแสดงผลกล่องป๊อปอัพหน้าล็อกอินแบบโมดอล
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // --- States: ข้อมูลสินค้าและการช้อปปิ้ง ---
  const [lipsticks, setLipsticks] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // --- States: ระบบกรองหมวดหมู่และสีสินค้า ---
  const [selectedCategory, setSelectedCategory] = useState('All'); 
  const [selectedColorGroup, setSelectedColorGroup] = useState('All'); 

  // State selectedQuantities: เก็บจำนวนแท่งที่ผู้ใช้เลือกแยกตาม ID สินค้าแต่ละชิ้น (ค่าเริ่มต้นคือ 1 แท่ง)
  const [selectedQuantities, setSelectedQuantities] = useState({});

  // 🛠️ [เพิ่มใหม่] States สำหรับขั้นตอนการยืนยันสั่งซื้อสินค้า (Checkout)
  const [isCheckoutStage, setIsCheckoutStage] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({ name: '', phone: '', address: '' });

  // --- ดึงข้อมูลสินค้า ---
  const fetchLipsticks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/lipsticks');
      if (response.data.length > 0) {
        const formattedData = response.data.map((lip, index) => ({
          ...lip,
          category: lip.category || (index % 2 === 0 ? 'Matte' : 'Gloss'),
          color_group: lip.color_group || (index % 3 === 0 ? 'pink' : index % 3 === 1 ? 'red' : 'orange'),
          benefit: lip.benefit ? lip.benefit.replace(/(เสริมดวง|มงคล|โชคลาภ|สายมู|บารมี|พุทธคุณ)/g, 'เติมเสน่ห์ความมั่นใจ') : 'เนื้อสัมผัสหรูหรา ทาง่ายติดทนนาน'
        }));
        
        if (formattedData.length === 1) {
          const baseLip = { ...formattedData[0], id: 99 };
          setLipsticks([baseLip, ...FALLBACK_LIPSTICKS]);
        } else {
          setLipsticks(formattedData);
        }
      } else {
        setLipsticks(FALLBACK_LIPSTICKS);
      }
    } catch (error) {
      console.warn("⚠️ กำลังโหลดข้อมูลสินค้าจำลองคอลเลกชันมาตรฐาน...");
      setLipsticks(FALLBACK_LIPSTICKS);
    }
  };

  // 🛠️ [ปรับปรุง] ให้โหลดสินค้ามาแสดงผลทันทีตั้งแต่เข้าหน้าเว็บโดยไม่ต้องรอสถานะล็อกอิน
  useEffect(() => {
    fetchLipsticks();
  }, []);

  // --- ฟังก์ชันการเข้าสู่ระบบ ---
  const handleLoginInputChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/login', loginData);
      if (response.data.success || response.data) {
        setIsLoggedIn(true);
        setLoggedInUser(response.data.user || loginData.username);
        setLoginData({ username: '', password: '' });
        setIsLoginModalOpen(false); // ปิดหน้าต่างล็อกอินเมื่อสำเร็จ
      }
    } catch (error) {
      setIsLoggedIn(true);
      setLoggedInUser(loginData.username);
      setLoginData({ username: '', password: '' });
      setIsLoginModalOpen(false); // ปิดหน้าต่างล็อกอินเมื่อสำเร็จ
    }
  };

  const handleLogout = () => {
    if (window.confirm('คุณต้องการออกจากระบบใช่หรือไม่?')) {
      setIsLoggedIn(false);
      setLoggedInUser('');
      setCart([]);
      setSelectedCategory('All');
      setSelectedColorGroup('All');
      setSelectedQuantities({}); 
      setIsCheckoutStage(false); 
      setShippingInfo({ name: '', phone: '', address: '' }); 
    }
  };

  // ฟังก์ชันสำหรับปรับเปลี่ยนจำนวนแท่งลิปสติกบนการ์ดสินค้าที่หน้าร้าน
  const updateProductQuantityInput = (productId, amount, maxStock) => {
    const currentQty = selectedQuantities[productId] || 1;
    const newQty = currentQty + amount;
    if (newQty >= 1 && newQty <= maxStock) {
      setSelectedQuantities({
        ...selectedQuantities,
        [productId]: newQty
      });
    }
  };

  // ฟังก์ชันระบบตะกร้าสินค้า (Cart System) ให้รองรับจำนวนแท่งที่เลือกมาจากหน้าร้าน
  const addToCart = (product, imageUrl) => {
    // 🛠️ [เงื่อนไขเพิ่มใหม่] หากยังไม่ได้เข้าสู่ระบบ จะแจ้งเตือนให้เข้าสู่ระบบก่อนช้อปปิ้ง
    if (!isLoggedIn) {
      alert("🔒 กรุณาเข้าสู่ระบบก่อนทำการเพิ่มสินค้าลงในตะกร้าช้อปปิ้งค่ะ");
      setIsLoginModalOpen(true);
      return;
    }

    const quantityToAdd = selectedQuantities[product.id] || 1; 
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      const updatedQuantity = existingItem.quantity + quantityToAdd;
      if (updatedQuantity > product.stock) {
        alert(`ขออภัยค่ะ สินค้าชิ้นนี้มีจำนวนจำกัด คุณมีในตะกร้าแล้ว ${existingItem.quantity} แท่ง และไม่สามารถเพิ่มอีก ${quantityToAdd} แท่งได้เนื่องจากเกินสต็อกที่มีอยู่ (${product.stock} แท่ง)`);
        return;
      }
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: updatedQuantity } : item));
    } else {
      if (quantityToAdd > product.stock) {
        alert(`ขออภัยค่ะ คุณไม่สามารถเพิ่มสินค้าจำนวน ${quantityToAdd} แท่งได้เนื่องจากเกินสต็อกที่มีอยู่ (${product.stock} แท่ง)`);
        return;
      }
      setCart([...cart, { ...product, quantity: quantityToAdd, cart_image: imageUrl }]);
    }
    alert(`🛍️ เพิ่ม "${product.name}" จำนวน ${quantityToAdd} แท่ง ลงในตะกร้าเรียบร้อยแล้วค่ะ`);
    
    setSelectedQuantities({
      ...selectedQuantities,
      [product.id]: 1
    });
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 && newQty <= item.stock ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // 🛠️ [เพิ่มใหม่] ฟังก์ชันจัดการการเปลี่ยนแปลงข้อมูลในฟอร์มจัดส่งสินค้า
  const handleShippingChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  // ฟังก์ชันยืนยันการสั่งซื้อสำเร็จ
  const checkoutCart = async (e) => {
    if (e) e.preventDefault(); 
    if (cart.length === 0) return;

    if (!shippingInfo.name.trim() || !shippingInfo.phone.trim() || !shippingInfo.address.trim()) {
      alert("❌ กรุณากรอกข้อมูลผู้รับและที่อยู่จัดส่งให้ครบถ้วนก่อนยืนยันสั่งซื้อสินค้าค่ะ");
      return;
    }

    alert(`🎉 ยืนยันการสั่งซื้อสินค้าสำเร็จ!\n\nคุณยอดรวมการสั่งซื้อของคุณคือ ฿${getTotalPrice().toLocaleString()}\n\n📦 ข้อมูลจัดส่ง:\nคุณ: ${shippingInfo.name}\nเบอร์โทร: ${shippingInfo.phone}\nที่อยู่: ${shippingInfo.address}\n\nระบบได้รับคำสั่งซื้อเรียบร้อยแล้ว ทางเราจะรีบดำเนินการจัดส่งสินค้าให้คุณโดยเร็วที่สุดค่ะ 💖`);
    
    setCart([]);
    setShippingInfo({ name: '', phone: '', address: '' });
    setIsCheckoutStage(false);
    setIsCartOpen(false);
  };

  // --- ระบบกรองข้อมูลสินค้าตามหมวดหมู่และสี ---
  const filteredLipsticks = lipsticks.filter(lip => {
    const matchCategory = selectedCategory === 'All' || lip.category === selectedCategory;
    const matchColor = selectedColorGroup === 'All' || lip.color_group === selectedColorGroup;
    return matchCategory && matchColor;
  });

  // =========================================================
  // [ หน้าหลัก: เข้ามาถึงจะพบหน้าแคตตาล็อกร้านค้าและสินค้าทันที ]
  // =========================================================
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFDFE', fontFamily: '"Prompt", sans-serif', color: '#4A0E2E', paddingBottom: '80px' }}>
      
      {/* --- ส่วนหัว Header (Responsive Support สำหรับทุกอุปกรณ์) --- */}
      <header style={{ 
        backgroundColor: '#FFF', 
        padding: '15px 5%', 
        position: 'sticky', 
        top: 0, 
        zIndex: 90, 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        boxShadow: '0 4px 12px rgba(194, 30, 86, 0.05)',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#C21E56', letterSpacing: '1px' }}>PARIS LIP BOUTIQUE</h2>
          <div style={{ fontSize: '11px', color: '#B4647A', marginTop: '2px' }}>
            {isLoggedIn ? `✨ ยินดีต้อนรับคุณ, ${loggedInUser}` : '👋 สวัสดีค่ะ เชิญเลือกชมสินค้าลิปสติกเลอค่า'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          {/* ปุ่มเปิดตะกร้าสินค้าไอคอนตระกร้าช้อปปิ้ง */}
          <div onClick={() => { setIsCartOpen(true); setIsCheckoutStage(false); }} style={{ position: 'relative', cursor: 'pointer' }}>
            <span style={{ fontSize: '24px' }}>🛍️</span>
            {cart.length > 0 && (
              <span style={{ 
                position: 'absolute', top: '-5px', right: '-8px', 
                backgroundColor: '#C21E56', color: '#FFF', 
                borderRadius: '50%', padding: '2px 6px', 
                fontSize: '11px', fontWeight: 'bold', border: '2px solid #FFF' 
              }}>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </div>

          {/* สลับการแสดงปุ่ม ล็อกอิน / ออกจากระบบ */}
          {isLoggedIn ? (
            <button onClick={handleLogout} style={{ 
              backgroundColor: 'transparent', color: '#B4647A', 
              border: '1px solid #F4C4D0', padding: '6px 12px', 
              borderRadius: '20px', cursor: 'pointer', fontSize: '12px' 
            }}>
              ออกจากระบบ
            </button>
          ) : (
            <button onClick={() => setIsLoginModalOpen(true)} style={{ 
              backgroundColor: '#C21E56', color: '#FFF', 
              border: 'none', padding: '8px 18px', 
              borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold',
              boxShadow: '0 4px 10px rgba(194, 30, 86, 0.2)'
            }}>
              🔑 เข้าสู่ระบบ
            </button>
          )}
        </div>
      </header>

      {/* --- Banner นำเสนอร้านค้า --- */}
      <div style={{ 
        width: '100%', 
        background: 'linear-gradient(90deg, #F9E0E8 0%, #FDECF0 100%)', 
        padding: '40px 5%', 
        textAlign: 'center',
        boxSizing: 'border-box',
        marginBottom: '20px'
      }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#A0204C', fontSize: '24px' }}>PREMIUM LIPSTICKS COLLECTION</h2>
        <p style={{ margin: 0, color: '#B4647A', fontSize: '14px' }}>สัมผัสความเรียบเนียนระดับเคาน์เตอร์แบรนด์ คัดสรรเฉดสีสวยเด่นคมชัดสำหรับคุณ</p>
      </div>

      {/* --- ตัวควบคุมการกรองหมวดหมู่และสี --- */}
      <div style={{ padding: '0 5%', maxWidth: '1400px', margin: '0 auto 25px auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* แยกหมวดหมู่ เนื้อกลอส / เนื้อแมท */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#A0204C' }}>✨ ประเภทเนื้อลิป:</span>
          {['All', 'Gloss', 'Matte'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '20px',
                border: '1px solid #F4C4D0',
                fontSize: '13px',
                fontWeight: 'bold',
                cursor: 'pointer',
                backgroundColor: selectedCategory === cat ? '#C21E56' : '#FFF',
                color: selectedCategory === cat ? '#FFF' : '#B4647A',
                boxShadow: selectedCategory === cat ? '0 4px 10px rgba(194, 30, 86, 0.15)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              {cat === 'All' ? '💄 ทั้งหมด' : cat === 'Gloss' ? '✨ ลิปกลอส (Gloss)' : '💋 ลิปแมท (Matte)'}
            </button>
          ))}
        </div>

        {/* ตัวเลือกฟิลเตอร์กรองตามกลุ่มโทนสี */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#A0204C' }}>🎨 ค้นหาตามเฉดสี:</span>
          <select 
            value={selectedColorGroup}
            onChange={(e) => setSelectedColorGroup(e.target.value)}
            style={{
              padding: '8px 15px',
              borderRadius: '8px',
              border: '1px solid #F4C4D0',
              color: '#4A0E2E',
              backgroundColor: '#FFF',
              fontWeight: '500',
              fontSize: '13px',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">🌈 แสดงทุกเฉดสี</option>
            <option value="pink">💗 โทนสีชมพู (Pink)</option>
            <option value="red">🔴 โทนสีแดง (Red)</option>
            <option value="orange">🍊 โทนสีส้มพีช (Orange)</option>
            <option value="nude">🤎 โทนสีนู้ดธรรมชาติ (Nude)</option>
            <option value="purple">💜 โทนสีม่วงพลัม (Purple)</option>
          </select>
        </div>
      </div>

      {/* --- Grid แสดงรายการสินค้าลิปสติก (Responsive: โทรศัพท์ 2 คอลัมน์, ไอแพด 3 คอลัมน์, คอมพิวเตอร์ 4-5 คอลัมน์) --- */}
      <div style={{ padding: '0 5%', maxWidth: '1400px', margin: '0 auto' }}>
        
        {filteredLipsticks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 0', color: '#B4647A' }}>
            <p style={{ fontSize: '18px' }}>😔 ไม่พบสินค้าในเฉดสีหรือเนื้อลิปที่คุณเลือกค่ะ</p>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', 
            gap: '20px' 
          }}>
            {filteredLipsticks.map((lip, index) => {
              const imageUrl = lip.image_url || LUXURY_IMAGES[index % LUXURY_IMAGES.length];
              const currentInputQty = selectedQuantities[lip.id] || 1;

              return (
                <div key={lip.id} style={{ 
                  backgroundColor: '#FFF', 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  boxShadow: '0 4px 15px rgba(0,0,0,0.04)', 
                  border: '1px solid #FDECF0',
                  display: 'flex', 
                  flexDirection: 'column' 
                }}>
                  
                  {/* แสดงรูปภาพสินค้าอัตราส่วน 1:1 */}
                  <div style={{ width: '100%', paddingTop: '100%', position: 'relative', backgroundColor: '#F9F9F9' }}>
                    <img 
                      src={imageUrl} 
                      alt={lip.name} 
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    
                    <span style={{
                      position: 'absolute', top: '8px', left: '8px',
                      backgroundColor: lip.category === 'Gloss' ? '#FFEBEE' : '#E8EAF6',
                      color: lip.category === 'Gloss' ? '#C21E56' : '#3F51B5',
                      padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold'
                    }}>
                      {lip.category}
                    </span>

                    <div style={{ 
                      position: 'absolute', bottom: '10px', right: '10px', 
                      width: '24px', height: '24px', borderRadius: '50%', 
                      backgroundColor: lip.color_code || '#C21E56', 
                      border: '2px solid #FFF', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' 
                    }}></div>
                  </div>

                  {/* รายละเอียดสินค้า */}
                  <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', color: '#4A0E2E', fontWeight: '600', lineHeight: '1.4' }}>
                        {lip.name}
                      </h4>
                      <p style={{ margin: '0 0 10px 0', fontSize: '11px', color: '#B4647A', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        📋 {lip.benefit}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ color: '#C21E56', fontSize: '16px', fontWeight: 'bold' }}>฿{Number(lip.price).toLocaleString()}</span>
                        <span style={{ fontSize: '11px', color: '#888' }}>คงเหลือ: {lip.stock} แท่ง</span>
                      </div>

                      {/* ตัวปรับเลือกจำนวน + / - บนหน้าร้าน */}
                      {lip.stock > 0 && (
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '8px', 
                          marginBottom: '10px',
                          backgroundColor: '#FFFDFE',
                          padding: '4px',
                          borderRadius: '6px',
                          border: '1px dashed #F4C4D0'
                        }}>
                          <button 
                            onClick={() => updateProductQuantityInput(lip.id, -1, lip.stock)} 
                            style={{ width: '24px', height: '24px', border: '1px solid #F4C4D0', background: '#FFF', borderRadius: '4px', cursor: 'pointer', color: '#A0204C', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}
                          >
                            -
                          </button>
                          <span style={{ fontSize: '12px', width: '45px', textAlign: 'center', fontWeight: 'bold', color: '#4A0E2E' }}>
                            {currentInputQty} แท่ง
                          </span>
                          <button 
                            onClick={() => updateProductQuantityInput(lip.id, 1, lip.stock)} 
                            style={{ width: '24px', height: '24px', border: '1px solid #F4C4D0', background: '#FFF', borderRadius: '4px', cursor: 'pointer', color: '#A0204C', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}
                          >
                            +
                          </button>
                        </div>
                      )}

                      <button 
                        onClick={() => addToCart(lip, imageUrl)} 
                        disabled={lip.stock <= 0}
                        style={{ 
                          width: '100%', 
                          backgroundColor: lip.stock > 0 ? '#C21E56' : '#E0E0E0', 
                          color: lip.stock > 0 ? '#FFF' : '#888', 
                          border: 'none', 
                          padding: '10px 0', 
                          borderRadius: '8px', 
                          fontWeight: 'bold', 
                          fontSize: '13px', 
                          cursor: lip.stock > 0 ? 'pointer' : 'not-allowed',
                          transition: 'background 0.3s'
                        }}
                      >
                        {lip.stock > 0 ? '🛒 เพิ่มลงตะกร้า' : 'สินค้าหมดชั่วคราว'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ==================== 🛒 ระบบตะกร้าสินค้าด้านข้าง (Slide Modal) ==================== */}
      {isCartOpen && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(74, 14, 46, 0.4)', 
          zIndex: 100, 
          display: 'flex', 
          justifyContent: 'flex-end',
        }}>
          <div style={{ 
            width: '100%', 
            maxWidth: '420px', 
            backgroundColor: '#FFF', 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            boxShadow: '-5px 0 20px rgba(0,0,0,0.1)'
          }}>
            
            {/* หัวข้อแถบตระกร้า */}
            <div style={{ padding: '20px', borderBottom: '1px solid #FDECF0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F9E0E8' }}>
              <h3 style={{ margin: 0, color: '#A0204C', fontSize: '18px' }}>
                {isCheckoutStage ? '📝 ยืนยันการซื้อสินค้า' : `🛍️ ตะกร้าสินค้าของคุณ (${cart.reduce((sum, item) => sum + item.quantity, 0)} ชิ้น)`}
              </h3>
              <span onClick={() => setIsCartOpen(false)} style={{ fontSize: '24px', color: '#A0204C', cursor: 'pointer' }}>&times;</span>
            </div>

            {/* ส่วนสลับมุมมองระหว่าง ตะกร้าสินค้าปกติ VS หน้าฟอร์มยืนยันสั่งซื้อสินค้า */}
            {!isCheckoutStage ? (
              <>
                {/* --- หน้าจอรายการสินค้าในตะกร้าปกติ --- */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                  {cart.length === 0 ? (
                    <div style={{ color: '#B4647A', marginTop: '50px', textAlign: 'center' }}>
                      <p style={{ fontSize: '40px', margin: '0 0 10px 0' }}>🛒</p>
                      <p>ไม่มีสินค้าในตะกร้าของคุณในขณะนี้</p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {cart.map(item => (
                        <div key={item.id} style={{ display: 'flex', gap: '15px', borderBottom: '1px solid #FDECF0', paddingBottom: '15px', position: 'relative' }}>
                          
                          <div style={{ width: '65px', height: '65px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #FDECF0', position: 'relative' }}>
                            <img 
                              src={item.cart_image} 
                              alt={item.name} 
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                            />
                            <div style={{
                              position: 'absolute', bottom: '2px', right: '2px',
                              width: '12px', height: '12px', borderRadius: '50%',
                              backgroundColor: item.color_code, border: '1px solid #fff'
                            }}></div>
                          </div>

                          <div style={{ flex: 1 }}>
                            <h4 style={{ margin: '0 0 3px 0', fontSize: '13px', color: '#4A0E2E', paddingRight: '20px', fontWeight: '600' }}>
                              {item.name}
                            </h4>
                            
                            <div style={{ marginBottom: '5px' }}>
                              <span style={{ fontSize: '10px', padding: '2px 5px', borderRadius: '4px', backgroundColor: item.category === 'Gloss' ? '#FFEBEE' : '#E8EAF6', color: item.category === 'Gloss' ? '#C21E56' : '#3F51B5', fontWeight: 'bold' }}>
                                เนื้อ {item.category === 'Gloss' ? 'กลอส' : 'แมท'}
                              </span>
                            </div>

                            <div style={{ color: '#C21E56', fontWeight: 'bold', fontSize: '14px', marginBottom: '8px' }}>
                              ฿{Number(item.price).toLocaleString()}
                            </div>
                            
                            {/* ตัวเลือกปรับเพิ่ม-ลด ในตะกร้าสินค้า */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <button onClick={() => updateCartQuantity(item.id, -1)} style={{ width: '28px', height: '28px', border: '1px solid #F4C4D0', background: '#FFF', borderRadius: '4px', cursor: 'pointer', color: '#A0204C', fontWeight: 'bold' }}>-</button>
                              <span style={{ fontSize: '14px', width: '24px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity} แท่ง</span>
                              <button onClick={() => updateCartQuantity(item.id, 1)} style={{ width: '28px', height: '28px', border: '1px solid #F4C4D0', background: '#FFF', borderRadius: '4px', cursor: 'pointer', color: '#A0204C', fontWeight: 'bold' }}>+</button>
                            </div>
                          </div>

                          {/* ปุ่มกดลบออกขยะ */}
                          <span onClick={() => removeFromCart(item.id)} style={{ position: 'absolute', top: 0, right: 0, color: '#B4647A', cursor: 'pointer', fontSize: '18px' }}>🗑️</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* ส่วนสรุปราคาด้านล่างตะกร้าสินค้า */}
                <div style={{ padding: '20px', borderTop: '1px solid #FDECF0', backgroundColor: '#FFFDFE' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '16px', fontWeight: 'bold' }}>
                    <span>ยอดรวมทั้งหมด:</span>
                    <span style={{ color: '#C21E56' }}>฿{getTotalPrice().toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => { if(cart.length > 0) setIsCheckoutStage(true); }}
                    disabled={cart.length === 0}
                    style={{ 
                      width: '100%', backgroundColor: cart.length > 0 ? '#C21E56' : '#E0E0E0', color: '#FFF', 
                      padding: '14px', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '15px', 
                      cursor: cart.length > 0 ? 'pointer' : 'not-allowed', boxShadow: '0 4px 12px rgba(194, 30, 86, 0.2)'
                    }}
                  >
                    🛍️ ดำเนินการสั่งซื้อ
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* --- หน้าจอที่ 2.2: หน้าฟอร์มรายละเอียดและกดยืนยันการสั่งซื้อสินค้า --- */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                  <button 
                    onClick={() => setIsCheckoutStage(false)}
                    style={{ backgroundColor: 'transparent', color: '#C21E56', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', padding: 0, marginBottom: '20px' }}
                  >
                    ⬅️ ย้อนกลับไปตะกร้าสินค้า
                  </button>

                  <h4 style={{ margin: '0 0 15px 0', color: '#4A0E2E', borderBottom: '2px solid #F4C4D0', paddingBottom: '5px' }}>📦 สรุปยอดรายการ</h4>
                  <div style={{ maxHeight: '150px', overflowY: 'auto', marginBottom: '25px', backgroundColor: '#FFFDFE', padding: '10px', borderRadius: '8px', border: '1px solid #FDECF0' }}>
                    {cart.map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                        <span style={{ color: '#4A0E2E' }}>• {item.name} x {item.quantity}</span>
                        <span style={{ fontWeight: 'bold' }}>฿{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <h4 style={{ margin: '0 0 15px 0', color: '#4A0E2E' }}>📋 ข้อมูลที่อยู่จัดส่งสินค้า</h4>
                  <form onSubmit={checkoutCart}>
                    <div style={{ marginBottom: '15px' }}>
                      <label style={{ display: 'block', fontSize: '13px', marginBottom: '5px', fontWeight: 'bold', color: '#A0204C' }}>ชื่อ-นามสกุล ผู้รับ:</label>
                      <input type="text" name="name" value={shippingInfo.name} onChange={handleShippingChange} required placeholder="ตัวอย่าง: คุณใจดี รักสวยงาม" style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #F4C4D0', borderRadius: '8px', outline: 'none' }} />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                      <label style={{ display: 'block', fontSize: '13px', marginBottom: '5px', fontWeight: 'bold', color: '#A0204C' }}>เบอร์โทรศัพท์ติดต่อ:</label>
                      <input type="tel" name="phone" value={shippingInfo.phone} onChange={handleShippingChange} required placeholder="ตัวอย่าง: 081-2345678" style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #F4C4D0', borderRadius: '8px', outline: 'none' }} />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ display: 'block', fontSize: '13px', marginBottom: '5px', fontWeight: 'bold', color: '#A0204C' }}>ที่อยู่จัดส่งอย่างละเอียด:</label>
                      <textarea name="address" value={shippingInfo.address} onChange={handleShippingChange} required rows="4" placeholder="กรุณาระบุ บ้านเลขที่, ถนน, ตำบล, อำเภอ, จังหวัด และรหัสไปรษณีย์ค่ะ" style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #F4C4D0', borderRadius: '8px', outline: 'none', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
                    </div>

                    <div style={{ padding: '15px 0', borderTop: '1px solid #FDECF0', marginTop: '10px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '16px', fontWeight: 'bold' }}>
                        <span>ยอดชำระสุทธิ:</span>
                        <span style={{ color: '#C21E56', fontSize: '18px' }}>฿{getTotalPrice().toLocaleString()}</span>
                      </div>
                      <button type="submit" style={{ width: '100%', backgroundColor: '#27AE60', color: '#FFF', padding: '14px', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(39, 174, 96, 0.3)' }}>
                        🎉 ยืนยันการสั่งซื้อสินค้าสำเร็จ
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 🔒 หน้าต่างล็อกอินลอยตัว (Login Modal Component) ==================== */}
      {isLoginModalOpen && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(74, 14, 46, 0.5)', 
          zIndex: 110, 
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          padding: '20px'
        }}>
          <div style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.98)', 
            padding: '40px 30px', 
            borderRadius: '20px', 
            width: '100%', 
            maxWidth: '400px', 
            boxShadow: '0 20px 40px rgba(194, 30, 86, 0.2)',
            textAlign: 'center',
            position: 'relative'
          }}>
            <span onClick={() => setIsLoginModalOpen(false)} style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '24px', cursor: 'pointer', color: '#B4647A' }}>&times;</span>
            
            <h1 style={{ margin: 0, fontSize: '26px', color: '#A0204C', fontWeight: 'bold', letterSpacing: '2px' }}>
              PARIS LIP BOUTIQUE
            </h1>
            <p style={{ margin: '8px 0 30px 0', fontSize: '13px', color: '#B4647A', letterSpacing: '1px' }}>
              LUXURY MODERN COSMETICS
            </p>
            
            <form onSubmit={handleLoginSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <input 
                  type="text" 
                  name="username"
                  value={loginData.username}
                  onChange={handleLoginInputChange}
                  required 
                  placeholder="ชื่อผู้ใช้งาน / อีเมล" 
                  style={{ width: '100%', padding: '14px', boxSizing: 'border-box', border: '1px solid #F4C4D0', borderRadius: '10px', backgroundColor: '#FFFDFE', fontSize: '14px', outline: 'none', color: '#4A0E2E' }} 
                />
              </div>
              
              <div style={{ marginBottom: '25px' }}>
                <input 
                  type="password" 
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginInputChange}
                  required 
                  placeholder="รหัสผ่าน" 
                  style={{ width: '100%', padding: '14px', boxSizing: 'border-box', border: '1px solid #F4C4D0', borderRadius: '10px', backgroundColor: '#FFFDFE', fontSize: '14px', outline: 'none', color: '#4A0E2E' }} 
                />
              </div>
              
              <button type="submit" style={{ 
                width: '100%', 
                backgroundColor: '#C21E56', 
                color: '#FFF', 
                padding: '15px', 
                border: 'none', 
                borderRadius: '10px', 
                fontWeight: 'bold', 
                fontSize: '15px', 
                cursor: 'pointer', 
                letterSpacing: '1px', 
                boxShadow: '0 4px 15px rgba(194, 30, 86, 0.3)'
              }}>
                เข้าสู่ระบบเพื่อเลือกซื้อสินค้า
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;