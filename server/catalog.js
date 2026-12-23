const u = 'https://m.media-amazon.com/images/I/';
const groups = {
  'Wearables': [
    ['Noise Pulse Go', 'Bluetooth Calling', 2249, '418tFshxkJL._SY300_SX300_QL70_FMwebp_'],
    ['Fastrack Watch', 'Analog Watch', 2195, '511nTkPHdJL._SX522_'],
    ['Noise Twist', 'AMOLED Display', 1799, '61BoaOUf+KL._SX679_'],
    ['Fire-Boltt Ninja', 'Smart Watch', 2499, '61zBJcICfFL._SX522_']],
  'Home & Decorative Items': [
    ['Canvas Wall Art', '3 Panel Set', 1299, '51CV4+O5sNL._SY300_SX300_QL70_FMwebp_'],
    ['Wooden Table Lamp', 'Fabric Shade', 2600, '61dv4NuDCIL._SX522_'],
    ['Flower Pot', 'Modern Design', 1649, '41q2qvjeD7L._SY300_SX300_QL70_FMwebp_'],
    ['Vintage Wall Clock', 'Silent Movement', 899, '41i8J6M3D3S._SY300_SX300_QL70_FMwebp_']],
  'Audio': [
    ['boAt Rockerz 550', 'Wireless Headphones', 1599, '41VFJcUHTvL._SY300_SX300_QL70_FMwebp_'],
    ['OnePlus Nord Buds 2', 'ANC Earbuds', 2499, '41mRXpgXUuL._SY300_SX300_QL70_FMwebp_'],
    ['Realme Buds Wireless', 'Neckband', 1799, '31MyoabpPZL._SY300_SX300_QL70_FMwebp_'],
    ['JBL Flip 5', 'Bluetooth Speaker', 1999, '61pmuSFKTML._SX522_']],
  'Electronics': [
    ['HP Laptop', 'Intel i5', 52990, '71w3oJ7aWyL._AC_SL1500_'],
    ['Samsung Galaxy M35', '5G Phone', 16999, '51VfGGh7quL._SY300_SX300_QL70_FMwebp_'],
    ['Xiaomi 4K TV', 'Google TV', 26999, '8132Yo9TNHL._SX522_'],
    ['Lenovo Laptop', 'Everyday Use', 79799, '51y+3m+n-YL._SX300_SY300_QL70_FMwebp_']]
};

export default Object.entries(groups)
  .flatMap(([category, list]) => list.map(item => [category, ...item]))
  .map(([category, title, description, price, img], i) => ({
    id: i + 1, category, title, description, price,
    thumbnail: `${u}${img}.jpg`, stock: 10, discountPercentage: 0
  }));
