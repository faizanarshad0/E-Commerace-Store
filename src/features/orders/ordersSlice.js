import { createSlice } from '@reduxjs/toolkit';
import { addDays, format } from 'date-fns';

// Generate random Pakistani delivery personnel (Males only)
const generateDeliveryPersonnel = () => {
  const maleNames = [
    'محمد احمد', 'علی حسن', 'عثمان ملک', 'حسن علی', 'بلال قریشی',
    'فیصل بٹ', 'عمران بھٹی', 'شاہد محمود', 'عدنان ملک', 'طارق حسین',
    'کامران شاہ', 'اسد علی', 'فرحان خان', 'وسیم اکرم', 'احسان اللہ',
    'Muhammad Ahmed', 'Ali Hassan', 'Usman Malik', 'Hassan Ali', 'Bilal Qureshi',
    'Faisal Butt', 'Imran Bhatti', 'Shahid Mehmood', 'Adnan Malik', 'Tariq Hussain',
    'Kamran Shah', 'Asad Ali', 'Farhan Khan', 'Waseem Akram', 'Ehsanullah Khan',
    'Rizwan Ahmed', 'Hamza Sheikh', 'Umer Farooq', 'Zubair Iqbal', 'Naveed Malik'
  ];
  
  const vehicles = [
    'LHR-1234', 'KHI-5678', 'ISB-9012', 'FSD-3456', 'LHR-7890',
    'KHI-2345', 'ISB-6789', 'FSD-0123', 'LHR-4567', 'KHI-8901',
    'ISB-2345', 'FSD-6789', 'LHR-0123', 'KHI-4567', 'ISB-8901',
    'MLT-1122', 'GUJ-3344', 'SWL-5566', 'QTA-7788', 'BWP-9900'
  ];

  // Generate realistic Pakistani phone numbers
  const generatePakistaniPhone = () => {
    const operators = ['300', '301', '302', '303', '304', '305', '306', '307', '308', '309', '310', '311', '312', '313', '314', '315', '316', '317', '318', '319', '320', '321', '322', '323', '324', '325'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    const number = Math.floor(1000000 + Math.random() * 9000000); // 7 digit number
    return `+92-${operator}-${number}`;
  };

  return {
    name: maleNames[Math.floor(Math.random() * maleNames.length)],
    phone: generatePakistaniPhone(),
    vehicle: vehicles[Math.floor(Math.random() * vehicles.length)],
  };
};

// Generate realistic order timeline with Pakistani date/time format
const generateOrderTimeline = (orderDate) => {
  const orderDateTime = new Date(orderDate);
  
  // Add random hours to make it more realistic (Pakistani business hours)
  const processingTime = new Date(orderDateTime.getTime() + (2 + Math.random() * 4) * 60 * 60 * 1000);
  const shippedTime = new Date(orderDateTime.getTime() + (6 + Math.random() * 18) * 60 * 60 * 1000);
  const inTransitTime = new Date(orderDateTime.getTime() + (24 + Math.random() * 24) * 60 * 60 * 1000);
  
  // Delivery should be 3-4 days from order (Pakistani delivery timeframe)
  const deliveryDays = 3 + Math.random(); // 3-4 days
  const outForDeliveryTime = addDays(orderDateTime, Math.floor(deliveryDays));
  const deliveredTime = new Date(outForDeliveryTime.getTime() + (2 + Math.random() * 6) * 60 * 60 * 1000);

  const now = new Date();
  
  // Pakistani date/time format function
  const formatPakistaniDateTime = (date) => {
    const options = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Karachi'
    };
    
    const formatted = new Intl.DateTimeFormat('en-PK', options).format(date);
    return formatted.replace(',', ' -');
  };
  
  return [
    {
      status: 'order_placed',
      title: 'آرڈر دیا گیا (Order Placed)',
      description: 'آپ کا آرڈر کنفرم ہو گیا ہے اور پیمنٹ مکمل ہو گئی ہے',
      timestamp: formatPakistaniDateTime(orderDateTime),
      completed: true,
    },
    {
      status: 'processing',
      title: 'تیاری میں (Processing)',
      description: 'آپ کے آرڈر کی اشیاء تیار کی جا رہی ہیں اور پیکنگ ہو رہی ہے',
      timestamp: formatPakistaniDateTime(processingTime),
      completed: processingTime <= now,
    },
    {
      status: 'shipped',
      title: 'بھیج دیا گیا (Shipped)',
      description: 'پیکج ہمارے گودام سے نکل گیا ہے اور راستے میں ہے',
      timestamp: formatPakistaniDateTime(shippedTime),
      completed: shippedTime <= now,
    },
    {
      status: 'in_transit',
      title: 'راستے میں (In Transit)',
      description: 'پیکج آپ کے ڈیلیوری ایڈریس کی طرف آ رہا ہے',
      timestamp: formatPakistaniDateTime(inTransitTime),
      completed: inTransitTime <= now,
      current: inTransitTime <= now && outForDeliveryTime > now,
    },
    {
      status: 'out_for_delivery',
      title: 'ڈیلیوری کے لیے نکلا (Out for Delivery)',
      description: 'پیکج ڈیلیوری کے لیے نکل گیا ہے اور آج پہنچے گا',
      timestamp: outForDeliveryTime > now ? 
        `متوقع: ${formatPakistaniDateTime(outForDeliveryTime)}` : 
        formatPakistaniDateTime(outForDeliveryTime),
      completed: outForDeliveryTime <= now,
      current: outForDeliveryTime <= now && deliveredTime > now,
    },
    {
      status: 'delivered',
      title: 'پہنچا دیا گیا (Delivered)',
      description: 'پیکج کامیابی سے ڈیلیور ہو گیا ہے',
      timestamp: deliveredTime > now ? 
        `متوقع: ${formatPakistaniDateTime(deliveredTime)}` : 
        formatPakistaniDateTime(deliveredTime),
      completed: deliveredTime <= now,
    },
  ];
};

const initialState = {
  orders: JSON.parse(localStorage.getItem('orders') || '[]'),
  currentOrder: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    createOrder(state, action) {
      const { customerInfo, items, total } = action.payload;
      const orderDate = new Date();
      const deliveryPersonnel = generateDeliveryPersonnel();
      
      const order = {
        id: `ORD-${Date.now()}`,
        orderDate: orderDate.toISOString(),
        customerInfo,
        items,
        total,
        status: 'order_placed',
        deliveryPersonnel,
        timeline: generateOrderTimeline(orderDate),
        estimatedDelivery: format(addDays(orderDate, 3 + Math.random()), 'dd/MM/yyyy'),
        trackingNumber: `TRK${Date.now().toString().slice(-8)}`,
      };
      
      state.orders.unshift(order);
      state.currentOrder = order;
      
      // Save to localStorage
      localStorage.setItem('orders', JSON.stringify(state.orders));
    },
    
    updateOrderStatus(state, action) {
      const { orderId, status } = action.payload;
      const order = state.orders.find(o => o.id === orderId);
      
      if (order) {
        order.status = status;
        
        // Update timeline completion status
        const statusIndex = order.timeline.findIndex(t => t.status === status);
        if (statusIndex !== -1) {
          order.timeline.forEach((item, index) => {
            if (index <= statusIndex) {
              item.completed = true;
              item.current = index === statusIndex;
            } else {
              item.current = false;
            }
          });
        }
        
        localStorage.setItem('orders', JSON.stringify(state.orders));
      }
    },
    
    setCurrentOrder(state, action) {
      const orderId = action.payload;
      state.currentOrder = state.orders.find(o => o.id === orderId) || null;
    },
    
    // Simulate real-time location updates
    updateDeliveryLocation(state, action) {
      const { orderId, location } = action.payload;
      const order = state.orders.find(o => o.id === orderId);
      
      if (order) {
        order.currentLocation = location;
        localStorage.setItem('orders', JSON.stringify(state.orders));
      }
    },
  },
});

export const {
  createOrder,
  updateOrderStatus,
  setCurrentOrder,
  updateDeliveryLocation,
} = ordersSlice.actions;

export default ordersSlice.reducer;

// Selectors
export const selectOrders = (state) => state.orders.orders;
export const selectCurrentOrder = (state) => state.orders.currentOrder;
export const selectOrderById = (orderId) => (state) => 
  state.orders.orders.find(order => order.id === orderId);