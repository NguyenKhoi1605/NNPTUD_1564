
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Cau 2: Khoi tao mang products
const products = [
  new Product(1, 'Laptop Dell', 25000000, 5, 'Electronics', true),
  new Product(2, 'iPhone 14', 30000000, 10, 'Electronics', true),
  new Product(3, 'Samsung Galaxy', 20000000, 8, 'Electronics', false),
  new Product(4, 'Tai nghe Sony', 5000000, 15, 'Accessories', true),
  new Product(5, 'Bàn phím Logitech', 1500000, 20, 'Accessories', true),
  new Product(6, 'Chuột gaming', 800000, 25, 'Accessories', false),
  new Product(7, 'Sách lập trình', 150000, 30, 'Books', true)
];

// Cau 3: Tao mang moi chi chua name, price
const namePriceArray = products.map(product => ({ name: product.name, price: product.price }));
console.log('Cau 3:', namePriceArray);

// Cau 4: Loc ra cac san pham con hang (quantity > 0)
const availableProducts = products.filter(product => product.quantity > 0);
console.log('Cau 4:', availableProducts);

// Cau 5: Kiem tra co it nhat mot san pham gia tren 30.000.000
const hasExpensiveProduct = products.some(product => product.price > 30000000);
console.log('Cau 5:', hasExpensiveProduct);

// Cau 6: Kiem tra tat ca san pham thuoc danh muc "Accessories" co dang ban (isAvailable = true)
const accessoriesProducts = products.filter(product => product.category === 'Accessories');
const allAccessoriesAvailable = accessoriesProducts.every(product => product.isAvailable);
console.log('Cau 6:', allAccessoriesAvailable);

// Cau 7: Tinh tong gia tri kho hang
const totalValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
console.log('Cau 7:', totalValue);

// Cau 8: Dung for...of duyet mang products va in ra: Ten san pham, Trang thai, Danh muc
console.log('Cau 8:');
for (const product of products) {
  console.log(`Ten: ${product.name}, Trang thai: ${product.isAvailable ? 'Dang ban' : 'Khong ban'}, Danh muc: ${product.category}`);
}

// Cau 9: Dung for...in de in ra ten thuoc tinh va gia tri tuong ung (lay vi du tu san pham dau tien)
console.log('Cau 9:');
const firstProduct = products[0];
for (const key in firstProduct) {
  console.log(`Thuoc tinh: ${key}, Gia tri: ${firstProduct[key]}`);
}

// Cau 10: Lay danh sach ten cac san pham dang ban va con hang
const sellingAndAvailableNames = products
  .filter(product => product.isAvailable && product.quantity > 0)
  .map(product => product.name);
console.log('Cau 10:', sellingAndAvailableNames);