import { useEffect, useMemo, useState } from 'react';
import api from './services/Api';
import Login from './pages/Login';
import publicBackground from './assets/login-background-seafood-gemini.png';
import publicLogo from './assets/logo-pacific-suppliers.jpg';
import reportLogo from './assets/pacific-suppliers-report.png';
import './App.css';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'clients', label: 'Clientes' },
  { id: 'activities', label: 'Actividades' },
  { id: 'sales', label: 'Ventas' },
  { id: 'orders', label: 'Pedidos' },
  { id: 'inventory', label: 'Inventario' },
  { id: 'products', label: 'Productos' },
  { id: 'reports', label: 'Reportes' },
  { id: 'users', label: 'Usuarios' },
];

const initialActivities = [
  {
    id: 1,
    title: 'Llamar a Taqueria El Fogon',
    client: 'Taqueria El Fogon',
    owner: 'Ventas',
    dueDate: '2026-05-21',
    dueTime: '10:30',
    channel: 'Telefono',
    priority: 'Alta',
    status: 'Pendiente',
    nextStep: 'Confirmar volumen de mariscos para el fin de semana.',
  },
  {
    id: 2,
    title: 'Enviar catalogo actualizado',
    client: 'Sushi House',
    owner: 'Compras',
    dueDate: '2026-05-22',
    dueTime: '12:00',
    channel: 'Correo',
    priority: 'Media',
    status: 'En proceso',
    nextStep: 'Incluir precios de salmon, atun y camaron.',
  },
  {
    id: 3,
    title: 'Confirmar pedido semanal',
    client: 'La Terraza',
    owner: 'Operaciones',
    dueDate: '2026-05-23',
    dueTime: '09:00',
    channel: 'WhatsApp',
    priority: 'Alta',
    status: 'Programado',
    nextStep: 'Validar horario de entrega y metodo de pago.',
  },
  {
    id: 4,
    title: 'Seguimiento de prospecto',
    client: 'Mariscos del Puerto',
    owner: 'Ventas',
    dueDate: '2026-05-24',
    dueTime: '16:00',
    channel: 'Visita',
    priority: 'Baja',
    status: 'Pendiente',
    nextStep: 'Presentar condiciones comerciales y credito inicial.',
  },
];

const initialOrders = [
  {
    id: 'P-1001',
    client: 'Taqueria El Fogon',
    contact: 'Mario Lopez',
    createdAt: '2026-05-20',
    deliveryDate: '2026-05-21',
    deliveryWindow: '10:00 - 12:00',
    total: 18450,
    paymentStatus: 'Pendiente',
    status: 'Preparando',
    priority: 'Alta',
    owner: 'Operaciones',
    items: ['Camaron pacotilla 12 kg', 'Pulpo cocido 8 kg', 'Filete blanco 10 kg'],
    notes: 'Entregar por acceso de proveedores y confirmar recepcion con cocina.',
  },
  {
    id: 'P-1002',
    client: 'Sushi House',
    contact: 'Ana Martinez',
    createdAt: '2026-05-20',
    deliveryDate: '2026-05-21',
    deliveryWindow: '13:00 - 15:00',
    total: 32900,
    paymentStatus: 'Pagado',
    status: 'En ruta',
    priority: 'Media',
    owner: 'Logistica',
    items: ['Salmon fresco 18 kg', 'Atun premium 10 kg', 'Camaron U12 6 kg'],
    notes: 'Pedido con cadena fria prioritaria. Revisar temperatura al cargar.',
  },
  {
    id: 'P-1003',
    client: 'La Terraza',
    contact: 'Sofia Ramirez',
    createdAt: '2026-05-19',
    deliveryDate: '2026-05-22',
    deliveryWindow: '09:00 - 11:00',
    total: 12300,
    paymentStatus: 'Credito',
    status: 'Pendiente',
    priority: 'Baja',
    owner: 'Ventas',
    items: ['Filete blanco 15 kg', 'Camaron pacotilla 5 kg'],
    notes: 'Esperando confirmacion de orden de compra antes de preparar.',
  },
  {
    id: 'P-1004',
    client: 'Mariscos del Puerto',
    contact: 'Jorge Castillo',
    createdAt: '2026-05-18',
    deliveryDate: '2026-05-20',
    deliveryWindow: '16:00 - 18:00',
    total: 24600,
    paymentStatus: 'Pagado',
    status: 'Entregado',
    priority: 'Media',
    owner: 'Logistica',
    items: ['Pulpo cocido 12 kg', 'Atun premium 7 kg', 'Calamar 10 kg'],
    notes: 'Cliente satisfecho. Programar seguimiento para recompra semanal.',
  },
];

const initialInventory = [
  {
    id: 1,
    product: 'Camaron pacotilla',
    category: 'Mariscos',
    stock: 42,
    minStock: 20,
    unit: 'kg',
    unitCost: 185,
    supplier: 'Pacific Seafoods',
    location: 'Camara fria A',
    lot: 'CAM-0526-A',
    expirationDate: '2026-05-27',
    status: 'Disponible',
  },
  {
    id: 2,
    product: 'Salmon fresco',
    category: 'Pescados',
    stock: 18,
    minStock: 25,
    unit: 'kg',
    unitCost: 310,
    supplier: 'Norte Azul',
    location: 'Camara fria B',
    lot: 'SAL-0526-B',
    expirationDate: '2026-05-24',
    status: 'Bajo',
  },
  {
    id: 3,
    product: 'Atun premium',
    category: 'Pescados',
    stock: 30,
    minStock: 15,
    unit: 'kg',
    unitCost: 420,
    supplier: 'Pacific Seafoods',
    location: 'Camara fria A',
    lot: 'ATU-0526-C',
    expirationDate: '2026-05-26',
    status: 'Disponible',
  },
  {
    id: 4,
    product: 'Pulpo cocido',
    category: 'Mariscos',
    stock: 9,
    minStock: 12,
    unit: 'kg',
    unitCost: 260,
    supplier: 'Costa Mayorista',
    location: 'Camara fria C',
    lot: 'PUL-0526-D',
    expirationDate: '2026-05-23',
    status: 'Bajo',
  },
];

const initialProducts = [
  {
    id: 1,
    sku: 'CAM-PAC-001',
    name: 'Camaron pacotilla',
    category: 'Mariscos',
    unit: 'kg',
    salePrice: 245,
    unitCost: 185,
    supplier: 'Pacific Seafoods',
    status: 'Activo',
    description: 'Camaron pacotilla limpio para restaurantes y cocinas industriales.',
  },
  {
    id: 2,
    sku: 'SAL-FRE-002',
    name: 'Salmon fresco',
    category: 'Pescados',
    unit: 'kg',
    salePrice: 390,
    unitCost: 310,
    supplier: 'Norte Azul',
    status: 'Activo',
    description: 'Salmon fresco para sushi, parrilla y preparaciones premium.',
  },
  {
    id: 3,
    sku: 'ATU-PRE-003',
    name: 'Atun premium',
    category: 'Pescados',
    unit: 'kg',
    salePrice: 520,
    unitCost: 420,
    supplier: 'Pacific Seafoods',
    status: 'Activo',
    description: 'Atun premium con calidad para cortes finos y restaurantes especializados.',
  },
  {
    id: 4,
    sku: 'PUL-COC-004',
    name: 'Pulpo cocido',
    category: 'Mariscos',
    unit: 'kg',
    salePrice: 340,
    unitCost: 260,
    supplier: 'Costa Mayorista',
    status: 'Activo',
    description: 'Pulpo cocido listo para porcionar y preparar en cocina.',
  },
  {
    id: 5,
    sku: 'FIL-BLA-005',
    name: 'Filete blanco',
    category: 'Pescados',
    unit: 'kg',
    salePrice: 210,
    unitCost: 155,
    supplier: 'Costa Mayorista',
    status: 'Activo',
    description: 'Filete blanco versatil para menu diario, empanizado o plancha.',
  },
];

const departmentOptions = [
  'Ventas',
  'Inventario',
  'Operaciones',
  'Compras',
  'Logistica',
  'Cobranza',
  'Gerencia',
  'Soporte',
  'Direccion',
];

const roleOptions = [
  { value: 'ventas', label: 'ventas' },
  { value: 'inventario', label: 'inventario' },
  { value: 'operaciones', label: 'operaciones' },
  { value: 'compras', label: 'compras' },
  { value: 'logistica', label: 'logistica' },
  { value: 'cobranza', label: 'cobranza' },
  { value: 'gerencia', label: 'gerencia' },
  { value: 'soporte', label: 'soporte' },
];

const ownerOptions = [
  'Ventas',
  'Compras',
  'Operaciones',
  'Logistica',
  'Inventario',
  'Cobranza',
  'Gerencia',
  'Soporte',
];

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [clients, setClients] = useState([]);
  const [activities, setActivities] = useState(initialActivities);
  const [orders, setOrders] = useState(initialOrders);
  const [inventory, setInventory] = useState(initialInventory);
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState([]);
  const [reports, setReports] = useState(null);
  const [clientHistories, setClientHistories] = useState({});
  const [deletedProducts, setDeletedProducts] = useState([]);
  const [systemUsers, setSystemUsers] = useState([]);
  const [activePage, setActivePage] = useState('dashboard');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [newClient, setNewClient] = useState({
    name: '',
    contact: '',
    email: '',
    phone: '',
    address: '',
    category: '',
    status: 'Prospecto',
  });
  const [newActivity, setNewActivity] = useState({
    title: '',
    client: '',
    owner: '',
    dueDate: '',
    dueTime: '',
    channel: '',
    priority: 'Media',
    status: 'Pendiente',
    nextStep: '',
  });
  const [newProduct, setNewProduct] = useState({
    sku: '',
    name: '',
    category: '',
    unit: 'kg',
    salePrice: '',
    unitCost: '',
    supplier: '',
    status: 'Activo',
    description: '',
  });
  const [newSale, setNewSale] = useState({
    clientId: '',
    productId: '',
    quantity: '',
    paymentStatus: 'Pagado',
    paymentMethod: 'Transferencia',
    deliveryDate: new Date().toISOString().slice(0, 10),
    deliveryWindow: '09:00 - 11:00',
    notes: '',
  });
  const [productDeletion, setProductDeletion] = useState({
    productId: '',
    reason: '',
  });
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    department: '',
    role: '',
    password: '',
  });
  const [editingUserId, setEditingUserId] = useState(null);
  const [error, setError] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [clientError, setClientError] = useState('');
  const [orderMessage, setOrderMessage] = useState('');
  const [saleMessage, setSaleMessage] = useState('');
  const [saleError, setSaleError] = useState('');
  const [orderUpdateMessage, setOrderUpdateMessage] = useState('');
  const [productMessage, setProductMessage] = useState('');
  const [userMessage, setUserMessage] = useState('');
  const [userError, setUserError] = useState('');
  const [reportMonth, setReportMonth] = useState(new Date().toISOString().slice(0, 7));
  const [reportFormat, setReportFormat] = useState('CSV');

  useEffect(() => {
    if (user) {
      getClients();
      getActivities();
      getOrders();
      getInventory();
      getProducts();
      getSales();
      getReports();

      if (user.role === 'admin') {
        getUsers();
      }
    }
  }, [user]);

  const selectedPage = useMemo(
    () => menuItems.find((item) => item.id === activePage),
    [activePage]
  );

  const visibleMenuItems = useMemo(() => {
    if (!user) return [];
    if (user.role === 'admin') return menuItems;

    const permissions = user.permissions || [];

    return menuItems.filter((item) => (
      item.id === 'dashboard' || permissions.includes(item.label)
    ));
  }, [user]);

  useEffect(() => {
    if (user && !visibleMenuItems.some((item) => item.id === activePage)) {
      setActivePage('dashboard');
    }
  }, [activePage, user, visibleMenuItems]);

  const totalClientSales = useMemo(
    () => clients.reduce((total, client) => total + Number(client.totalSales || 0), 0),
    [clients]
  );

  const totalOrderSales = useMemo(
    () => orders.reduce((total, order) => total + Number(order.total || 0), 0),
    [orders]
  );

  const inventoryValue = useMemo(
    () => inventory.reduce((total, item) => total + item.stock * item.unitCost, 0),
    [inventory]
  );

  const productCatalogValue = useMemo(
    () => products.reduce((total, product) => total + Number(product.salePrice || 0), 0),
    [products]
  );

  const lowStockItems = useMemo(
    () => inventory.filter((item) => item.stock <= item.minStock),
    [inventory]
  );

  const pendingOrders = useMemo(
    () => orders.filter((order) => order.status !== 'Entregado'),
    [orders]
  );

  const urgentActivities = useMemo(
    () => activities.filter((activity) => activity.priority === 'Alta'),
    [activities]
  );

  const topClients = useMemo(
    () => [...clients]
      .sort((firstClient, secondClient) => Number(secondClient.totalSales || 0) - Number(firstClient.totalSales || 0))
      .slice(0, 3),
    [clients]
  );

  const clientSalesChartData = useMemo(
    () => [...clients]
      .sort((firstClient, secondClient) => Number(secondClient.totalSales || 0) - Number(firstClient.totalSales || 0))
      .slice(0, 5),
    [clients]
  );

  const maxClientSales = useMemo(
    () => Math.max(...clientSalesChartData.map((client) => Number(client.totalSales || 0)), 1),
    [clientSalesChartData]
  );

  const orderStatusData = useMemo(() => {
    const statusCounts = orders.reduce((totals, order) => ({
      ...totals,
      [order.status]: (totals[order.status] || 0) + 1,
    }), {});

    return Object.entries(statusCounts).map(([status, count]) => ({ status, count }));
  }, [orders]);

  const maxOrderStatusCount = useMemo(
    () => Math.max(...orderStatusData.map((item) => item.count), 1),
    [orderStatusData]
  );

  const inventoryHealth = useMemo(() => {
    const low = lowStockItems.length;
    const available = Math.max(inventory.length - low, 0);

    return { available, low, total: inventory.length || 1 };
  }, [inventory, lowStockItems]);

  const totalSalesAmount = useMemo(
    () => sales.reduce((total, sale) => total + Number(sale.total || 0), 0),
    [sales]
  );

  const totalSoldUnits = useMemo(
    () => sales.reduce((total, sale) => total + Number(sale.quantity || 0), 0),
    [sales]
  );

  const averageSaleAmount = useMemo(
    () => (sales.length ? totalSalesAmount / sales.length : 0),
    [sales, totalSalesAmount]
  );

  const pendingSalesAmount = useMemo(
    () => sales
      .filter((sale) => sale.paymentStatus !== 'Pagado')
      .reduce((total, sale) => total + Number(sale.total || 0), 0),
    [sales]
  );

  const grossSalesProfit = useMemo(
    () => sales.reduce((total, sale) => total + Number(sale.grossProfit || 0), 0),
    [sales]
  );

  const salesByPaymentStatus = useMemo(() => {
    const totals = sales.reduce((statusTotals, sale) => ({
      ...statusTotals,
      [sale.paymentStatus]: {
        count: (statusTotals[sale.paymentStatus]?.count || 0) + 1,
        amount: (statusTotals[sale.paymentStatus]?.amount || 0) + Number(sale.total || 0),
      },
    }), {});

    return Object.entries(totals).map(([status, detail]) => ({ status, ...detail }));
  }, [sales]);

  const topSalesProduct = useMemo(() => {
    const productTotals = sales.reduce((totals, sale) => ({
      ...totals,
      [sale.product]: {
        product: sale.product,
        quantity: (totals[sale.product]?.quantity || 0) + Number(sale.quantity || 0),
        amount: (totals[sale.product]?.amount || 0) + Number(sale.total || 0),
      },
    }), {});

    return Object.values(productTotals).sort((first, second) => second.amount - first.amount)[0];
  }, [sales]);

  const topSalesClient = useMemo(() => {
    const clientTotals = sales.reduce((totals, sale) => ({
      ...totals,
      [sale.client]: {
        client: sale.client,
        count: (totals[sale.client]?.count || 0) + 1,
        amount: (totals[sale.client]?.amount || 0) + Number(sale.total || 0),
      },
    }), {});

    return Object.values(clientTotals).sort((first, second) => second.amount - first.amount)[0];
  }, [sales]);

  const formatCurrency = (amount) => (
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(amount)
  );

  const formatDate = (date) => (
    new Intl.DateTimeFormat('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date))
  );

  const downloadBlob = (content, filename, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const csvValue = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;

  const downloadCsv = (filename, rows) => {
    const content = rows.map((row) => row.map(csvValue).join(',')).join('\n');

    downloadBlob(`\uFEFF${content}`, filename, 'text/csv;charset=utf-8');
  };

  const normalizePdfText = (value) => String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, ' ');

  const escapePdfText = (value) => normalizePdfText(value)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

  const loadPdfLogo = () => new Promise((resolve) => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement('canvas');
      const targetWidth = 420;
      const scale = targetWidth / image.width;
      const targetHeight = Math.round(image.height * scale);
      const context = canvas.getContext('2d');

      canvas.width = targetWidth;
      canvas.height = targetHeight;
      context.drawImage(image, 0, 0, targetWidth, targetHeight);

      const base64 = canvas.toDataURL('image/jpeg', 0.86).split(',')[1];
      const binary = atob(base64);
      const hex = Array.from(binary, (character) => (
        character.charCodeAt(0).toString(16).padStart(2, '0')
      )).join('');

      resolve({
        hex,
        width: targetWidth,
        height: targetHeight,
      });
    };

    image.onerror = () => resolve(null);
    image.src = reportLogo;
  });

  const createPdfContent = (lines, logo) => {
    const linesPerPage = logo ? 34 : 42;
    const pages = [];

    for (let index = 0; index < lines.length; index += linesPerPage) {
      pages.push(lines.slice(index, index + linesPerPage));
    }

    const objects = [];
    const pageIds = [];

    objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';

    let nextObjectId = 4;
    let logoObjectId = null;

    if (logo) {
      logoObjectId = nextObjectId;
      nextObjectId += 1;
      objects[logoObjectId] = [
        `<< /Type /XObject /Subtype /Image /Width ${logo.width}`,
        `/Height ${logo.height} /ColorSpace /DeviceRGB /BitsPerComponent 8`,
        `/Filter [/ASCIIHexDecode /DCTDecode] /Length ${logo.hex.length + 1} >>`,
        'stream',
        `${logo.hex}>`,
        'endstream',
      ].join('\n');
    }

    pages.forEach((pageLines, index) => {
      const contentId = nextObjectId + (index * 2);
      const pageId = contentId + 1;
      const logoWidth = 250;
      const logoHeight = logo ? Math.round((logo.height / logo.width) * logoWidth) : 0;
      const logoX = Math.round((612 - logoWidth) / 2);
      const logoY = 792 - logoHeight - 34;
      const textY = logo ? logoY - 28 : 744;
      const content = [
        ...(logo ? [
          'q',
          `${logoWidth} 0 0 ${logoHeight} ${logoX} ${logoY} cm`,
          '/Logo Do',
          'Q',
        ] : []),
        'BT',
        '/F1 11 Tf',
        `48 ${textY} Td`,
        '14 TL',
        ...pageLines.map((line) => `(${escapePdfText(line)}) Tj T*`),
        'ET',
      ].join('\n');
      const resourceXObject = logoObjectId ? ` /XObject << /Logo ${logoObjectId} 0 R >>` : '';

      objects[contentId] = `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
      objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >>${resourceXObject} >> /Contents ${contentId} 0 R >>`;
      pageIds.push(pageId);
    });

    objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

    let pdf = '%PDF-1.4\n';
    const offsets = [0];

    objects.forEach((object, index) => {
      if (!object) return;
      offsets[index] = pdf.length;
      pdf += `${index} 0 obj\n${object}\nendobj\n`;
    });

    const xrefOffset = pdf.length;
    const maxId = objects.length - 1;

    pdf += `xref\n0 ${maxId + 1}\n`;
    pdf += '0000000000 65535 f \n';

    for (let index = 1; index <= maxId; index += 1) {
      pdf += `${String(offsets[index] || 0).padStart(10, '0')} 00000 n \n`;
    }

    pdf += `trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

    return pdf;
  };

  const downloadPdf = async (filename, lines) => {
    const logo = await loadPdfLogo();

    downloadBlob(createPdfContent(lines, logo), filename, 'application/pdf');
  };

  const getMonthlySales = () => sales.filter((sale) => String(sale.saleDate || '').startsWith(reportMonth));

  const handleGenerateMonthlyReport = async (event) => {
    event.preventDefault();

    const monthlySales = getMonthlySales();
    const monthlyTotal = monthlySales.reduce((total, sale) => total + Number(sale.total || 0), 0);
    const monthlyProfit = monthlySales.reduce((total, sale) => total + Number(sale.grossProfit || 0), 0);
    const monthlyPending = monthlySales
      .filter((sale) => sale.paymentStatus !== 'Pagado')
      .reduce((total, sale) => total + Number(sale.total || 0), 0);
    const filename = `reporte-ventas-${reportMonth}`;

    if (reportFormat === 'CSV') {
      downloadCsv(`${filename}.csv`, [
        ['PACIFIC SUPPLIERS'],
        ['Logo corporativo', 'Incluido visualmente en la version PDF'],
        ['Reporte mensual', reportMonth],
        ['Ventas', monthlySales.length],
        ['Total vendido', monthlyTotal],
        ['Margen bruto', monthlyProfit],
        ['Por cobrar', monthlyPending],
        [],
        ['Folio', 'Cliente', 'Producto', 'Cantidad', 'Unidad', 'Precio', 'Total', 'Margen', 'Pago', 'Metodo', 'Fecha venta', 'Entrega', 'Pedido', 'Vendedor'],
        ...monthlySales.map((sale) => [
          sale.folio,
          sale.client,
          sale.product,
          sale.quantity,
          sale.unit,
          sale.unitPrice,
          sale.total,
          sale.grossProfit,
          sale.paymentStatus,
          sale.paymentMethod,
          sale.saleDate,
          sale.deliveryDate,
          sale.generatedOrderId,
          sale.seller,
        ]),
      ]);
      return;
    }

    await downloadPdf(`${filename}.pdf`, [
      'Pacific Suppliers',
      `Reporte mensual de ventas - ${reportMonth}`,
      '',
      `Ventas registradas: ${monthlySales.length}`,
      `Total vendido: ${formatCurrency(monthlyTotal)}`,
      `Margen bruto: ${formatCurrency(monthlyProfit)}`,
      `Por cobrar: ${formatCurrency(monthlyPending)}`,
      '',
      'Detalle',
      ...monthlySales.flatMap((sale) => [
        `${sale.folio} | ${sale.client} | ${sale.product}`,
        `${sale.quantity} ${sale.unit} x ${formatCurrency(sale.unitPrice)} | Total ${formatCurrency(sale.total)} | ${sale.paymentStatus}`,
        `Venta ${formatDate(sale.saleDate)} | Entrega ${formatDate(sale.deliveryDate)} | Pedido ${sale.generatedOrderId}`,
        '',
      ]),
    ]);
  };

  const handleGenerateInvoice = async (sale) => {
    const client = clients.find((item) => item.name === sale.client);
    const subtotal = Number(sale.total || 0);
    const iva = subtotal * 0.16;
    const total = subtotal + iva;

    await downloadPdf(`factura-${sale.folio}.pdf`, [
      'Pacific Suppliers',
      'Factura de venta',
      '',
      `Folio factura: F-${sale.folio}`,
      `Folio venta: ${sale.folio}`,
      `Pedido relacionado: ${sale.generatedOrderId}`,
      `Fecha: ${formatDate(sale.saleDate)}`,
      '',
      'Cliente',
      `Nombre: ${sale.client}`,
      `Contacto: ${client?.contact || 'No registrado'}`,
      `Telefono: ${client?.phone || 'No registrado'}`,
      `Correo: ${client?.email || 'No registrado'}`,
      `Direccion: ${client?.address || 'No registrada'}`,
      '',
      'Detalle de producto',
      `Producto: ${sale.product}`,
      `Cantidad: ${sale.quantity} ${sale.unit}`,
      `Precio unitario: ${formatCurrency(sale.unitPrice)}`,
      `Subtotal: ${formatCurrency(subtotal)}`,
      `IVA 16%: ${formatCurrency(iva)}`,
      `Total: ${formatCurrency(total)}`,
      '',
      'Pago y entrega',
      `Estado de pago: ${sale.paymentStatus}`,
      `Metodo de pago: ${sale.paymentMethod}`,
      `Entrega: ${formatDate(sale.deliveryDate)} / ${sale.deliveryWindow}`,
      `Vendedor: ${sale.seller}`,
      '',
      `Observaciones: ${sale.notes || 'Sin observaciones'}`,
    ]);
  };

  const getClients = async () => {
    try {
      const response = await api.get('/clients');
      setClients(response.data);
      setError('');
      setClientError('');
    } catch (requestError) {
      setError('No se pudieron cargar los clientes');
    }
  };

  const getProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (requestError) {
      setProductMessage('No se pudieron cargar los productos desde la base de datos');
    }
  };

  const getInventory = async () => {
    try {
      const response = await api.get('/inventory');
      setInventory(response.data);
    } catch (requestError) {
      setError('No se pudo cargar inventario desde la base de datos');
    }
  };

  const getActivities = async () => {
    try {
      const response = await api.get('/activities');
      setActivities(response.data);
    } catch (requestError) {
      setError('No se pudieron cargar las actividades desde la base de datos');
    }
  };

  const getOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (requestError) {
      setOrderMessage('No se pudieron cargar los pedidos desde la base de datos');
    }
  };

  const getSales = async () => {
    try {
      const response = await api.get('/sales');
      setSales(response.data);
    } catch (requestError) {
      setSaleError('No se pudieron cargar las ventas desde la base de datos');
    }
  };

  const getReports = async () => {
    try {
      const response = await api.get('/reports');
      setReports(response.data);
    } catch (requestError) {
      setReports(null);
    }
  };

  const getClientHistory = async (clientId) => {
    try {
      const response = await api.get(`/clients/${clientId}/history`);
      setClientHistories((currentHistories) => ({
        ...currentHistories,
        [clientId]: response.data,
      }));
    } catch (requestError) {
      setClientError('No se pudo cargar el historial del cliente');
    }
  };

  const handleCreateClient = async (event) => {
    event.preventDefault();
    setClientError('');
    setClientMessage('');

    try {
      const response = await api.post('/clients', newClient);
      setClients((currentClients) => [...currentClients, response.data]);
      setNewClient({
        name: '',
        contact: '',
        email: '',
        phone: '',
        address: '',
        category: '',
        status: 'Prospecto',
      });
      setClientMessage('Cliente creado correctamente');
    } catch (requestError) {
      setClientError(requestError.response?.data?.message || 'No se pudo crear el cliente');
    }
  };

  const handleCreateActivity = async (event) => {
    event.preventDefault();

    try {
      const response = await api.post('/activities', newActivity);
      setActivities((currentActivities) => [response.data, ...currentActivities]);
      setNewActivity({
        title: '',
        client: '',
        owner: '',
        dueDate: '',
        dueTime: '',
        channel: '',
        priority: 'Media',
        status: 'Pendiente',
        nextStep: '',
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'No se pudo crear la actividad');
    }
  };

  const handleRefreshOrdersFromActivities = () => {
    const existingActivityOrderIds = new Set(
      orders.map((order) => order.sourceActivityId).filter(Boolean)
    );

    const activityOrders = activities
      .filter((activity) => {
        const text = `${activity.title} ${activity.nextStep}`.toLowerCase();
        return text.includes('pedido') && !existingActivityOrderIds.has(activity.id);
      })
      .map((activity) => ({
        id: `ACT-${activity.id}`,
        sourceActivityId: activity.id,
        client: activity.client,
        contact: 'Pendiente',
        createdAt: new Date().toISOString().slice(0, 10),
        deliveryDate: activity.dueDate,
        deliveryWindow: activity.dueTime,
        total: 0,
        paymentStatus: 'Pendiente',
        status: activity.status === 'En proceso' ? 'Preparando' : 'Pendiente',
        priority: activity.priority,
        owner: activity.owner,
        items: ['Productos por definir'],
        notes: activity.nextStep,
      }));

    if (activityOrders.length === 0) {
      setOrderMessage('No hay actividades nuevas relacionadas con pedidos');
      return;
    }

    setOrders((currentOrders) => [...activityOrders, ...currentOrders]);
    setOrderMessage(`${activityOrders.length} pedido(s) agregado(s) desde Actividades`);
  };

  const handleUpdateOrder = async (orderId, updates) => {
    setOrderUpdateMessage('');

    try {
      const response = await api.put(`/orders/${orderId}`, updates);
      setOrders((currentOrders) => currentOrders.map((order) => (
        order.id === orderId ? response.data : order
      )));
      setOrderUpdateMessage(`Pedido ${orderId} actualizado`);
    } catch (requestError) {
      setOrderUpdateMessage(requestError.response?.data?.message || 'No se pudo actualizar el pedido');
    }
  };

  const handleCreateSale = async (event) => {
    event.preventDefault();
    setSaleMessage('');
    setSaleError('');

    const clientId = Number(newSale.clientId);
    const productId = Number(newSale.productId);
    const quantity = Number(newSale.quantity);
    const selectedClient = clients.find((client) => Number(client.id) === clientId);
    const selectedProduct = products.find((product) => Number(product.id) === productId);

    if (!selectedClient || !selectedProduct || quantity <= 0) {
      setSaleError('Selecciona cliente, producto y una cantidad valida');
      return;
    }

    const inventoryItem = inventory.find((item) => item.product === selectedProduct.name);

    if (!inventoryItem) {
      setSaleError('El producto seleccionado no tiene inventario registrado');
      return;
    }

    if (inventoryItem.stock < quantity) {
      setSaleError(`Stock insuficiente. Disponible: ${inventoryItem.stock} ${inventoryItem.unit}`);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    try {
      const response = await api.post('/sales', {
        ...newSale,
        clientId,
        productId,
        quantity,
      });
      const { sale, order, activity, inventoryItem: updatedInventoryItem, client: updatedClient } = response.data;

      setSales((currentSales) => [sale, ...currentSales]);
      setOrders((currentOrders) => [order, ...currentOrders]);
      setActivities((currentActivities) => [activity, ...currentActivities]);
      setInventory((currentInventory) => currentInventory.map((item) => (
        item.id === updatedInventoryItem.id ? updatedInventoryItem : item
      )));
      setClients((currentClients) => currentClients.map((client) => (
        Number(client.id) === Number(updatedClient.id) ? updatedClient : client
      )));
      setNewSale({
        clientId: '',
        productId: '',
        quantity: '',
        paymentStatus: 'Pagado',
        paymentMethod: 'Transferencia',
        deliveryDate: today,
        deliveryWindow: '09:00 - 11:00',
        notes: '',
      });
      setSaleMessage(`Venta ${sale.folio} registrada correctamente`);
      getReports();
    } catch (requestError) {
      setSaleError(requestError.response?.data?.message || 'No se pudo registrar la venta');
    }
  };

  const handleCreateProduct = async (event) => {
    event.preventDefault();
    setProductMessage('');

    if (Number(newProduct.salePrice) <= 0 || Number(newProduct.unitCost) < 0) {
      setProductMessage('Precio y costo deben ser validos');
      return;
    }

    try {
      const response = await api.post('/products', newProduct);
      setProducts((currentProducts) => [response.data, ...currentProducts]);
      setNewProduct({
        sku: '',
        name: '',
        category: '',
        unit: 'kg',
        salePrice: '',
        unitCost: '',
        supplier: '',
        status: 'Activo',
        description: '',
      });
      setProductMessage('Producto creado correctamente');
      getReports();
    } catch (requestError) {
      setProductMessage(requestError.response?.data?.message || 'No se pudo crear el producto');
    }
  };

  const handleDeleteProduct = async (event) => {
    event.preventDefault();

    if (user.role !== 'admin') {
      setProductMessage('Solo el administrador puede eliminar productos');
      return;
    }

    const productId = Number(productDeletion.productId);
    const product = products.find((item) => item.id === productId);

    if (!product) {
      setProductMessage('Selecciona un producto valido para eliminar');
      return;
    }

    try {
      await api.delete(`/products/${productId}`, { data: { reason: productDeletion.reason } });
      setProducts((currentProducts) => currentProducts.filter((item) => item.id !== productId));
      setInventory((currentInventory) => currentInventory.filter((item) => item.product !== product.name));
      setDeletedProducts((currentDeletedProducts) => [
        {
          ...product,
          deletedAt: new Date().toISOString().slice(0, 10),
          deletionReason: productDeletion.reason,
        },
        ...currentDeletedProducts,
      ]);
      setProductDeletion({ productId: '', reason: '' });
      setProductMessage(`Producto eliminado: ${product.name}`);
      getReports();
    } catch (requestError) {
      setProductMessage(requestError.response?.data?.message || 'No se pudo eliminar el producto');
    }
  };

  const getUsers = async () => {
    try {
      const response = await api.get('/users');
      setSystemUsers(response.data);
      setUserError('');
    } catch (requestError) {
      setUserError('No se pudieron cargar los usuarios');
    }
  };

  const handleCreateUser = async (event) => {
    event.preventDefault();
    setUserError('');
    setUserMessage('');

    try {
      if (editingUserId) {
        const response = await api.put(`/users/${editingUserId}`, newUser);
        setSystemUsers((currentUsers) => currentUsers.map((systemUser) => (
          systemUser.id === editingUserId ? response.data : systemUser
        )));

        if (user.id === editingUserId) {
          const updatedUser = { ...user, ...response.data };
          setUser(updatedUser);
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }

        setEditingUserId(null);
        setUserMessage('Usuario actualizado correctamente');
      } else {
        const response = await api.post('/users', newUser);
        setSystemUsers((currentUsers) => [...currentUsers, response.data]);
        setUserMessage('Usuario creado correctamente');
      }

      setNewUser({ name: '', email: '', department: '', role: '', password: '' });
    } catch (requestError) {
      setUserError(requestError.response?.data?.message || 'No se pudo guardar el usuario');
    }
  };

  const handleEditUser = (systemUser) => {
    setEditingUserId(systemUser.id);
    setUserMessage('');
    setUserError('');
    setNewUser({
      name: systemUser.name,
      email: systemUser.email,
      department: systemUser.department,
      role: systemUser.role,
      password: '',
    });
  };

  const handleCancelUserEdit = () => {
    setEditingUserId(null);
    setNewUser({ name: '', email: '', department: '', role: '', password: '' });
    setUserError('');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setClients([]);
    setSystemUsers([]);
    setSales([]);
    setReports(null);
    setClientHistories({});
    setError('');
    setClientError('');
    setClientMessage('');
    setOrderMessage('');
    setOrderUpdateMessage('');
    setSaleError('');
    setSaleMessage('');
    setProductMessage('');
    setEditingUserId(null);
    setUserError('');
    setUserMessage('');
    setActivePage('dashboard');
  };

  const renderStatus = (status) => (
    <span className={`status status-${status.toLowerCase().replaceAll(' ', '-')}`}>
      {status}
    </span>
  );

  const renderClientsTable = ({ detailed = false } = {}) => (
    <div className="panel">
      <div className="panel-header">
        <h2>{detailed ? 'Detalle de clientes' : 'Clientes'}</h2>
        <button type="button" className="secondary-button" onClick={getClients}>
          Actualizar
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Nombre</th>
            {detailed && <th>Contacto</th>}
            {detailed && <th>Correo</th>}
            <th>Telefono</th>
            {detailed && <th>Tipo</th>}
            {detailed && <th>Pedidos</th>}
            {detailed && <th>Ultima compra</th>}
            <th>Ventas total</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>{client.name}</td>
              {detailed && <td>{client.contact}</td>}
              {detailed && <td>{client.email}</td>}
              <td>{client.phone}</td>
              {detailed && <td>{client.category}</td>}
              {detailed && <td>{client.ordersCount}</td>}
              {detailed && <td>{formatDate(client.lastOrderDate)}</td>}
              <td>{formatCurrency(client.totalSales || 0)}</td>
              <td>{renderStatus(client.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderClientsDetail = () => (
    <>
      <div className="stats-grid client-stats">
        <article className="stat-card">
          <span>Clientes registrados</span>
          <strong>{clients.length}</strong>
        </article>
        <article className="stat-card">
          <span>Ventas total clientes</span>
          <strong>{formatCurrency(totalClientSales)}</strong>
        </article>
        <article className="stat-card">
          <span>Clientes activos</span>
          <strong>{clients.filter((client) => client.status === 'Activo').length}</strong>
        </article>
        <article className="stat-card">
          <span>Pedidos acumulados</span>
          <strong>{clients.reduce((total, client) => total + Number(client.ordersCount || 0), 0)}</strong>
        </article>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Agregar cliente</h2>
          <button type="button" className="secondary-button" onClick={getClients}>
            Actualizar
          </button>
        </div>

        <form className="client-form" onSubmit={handleCreateClient}>
          <label>
            Nombre
            <input
              type="text"
              value={newClient.name}
              onChange={(event) => setNewClient({ ...newClient, name: event.target.value })}
              placeholder="Ej. Restaurante Pacifico"
              required
            />
          </label>

          <label>
            Contacto
            <input
              type="text"
              value={newClient.contact}
              onChange={(event) => setNewClient({ ...newClient, contact: event.target.value })}
              placeholder="Nombre del contacto"
              required
            />
          </label>

          <label>
            Correo
            <input
              type="email"
              value={newClient.email}
              onChange={(event) => setNewClient({ ...newClient, email: event.target.value })}
              placeholder="cliente@correo.com"
              required
            />
          </label>

          <label>
            Telefono
            <input
              type="tel"
              value={newClient.phone}
              onChange={(event) => setNewClient({ ...newClient, phone: event.target.value })}
              placeholder="5512345678"
              required
            />
          </label>

          <label>
            Categoria
            <select
              value={newClient.category}
              onChange={(event) => setNewClient({ ...newClient, category: event.target.value })}
              required
            >
              <option value="">Seleccionar</option>
              <option value="Restaurante">Restaurante</option>
              <option value="Hotel">Hotel</option>
              <option value="Distribuidor">Distribuidor</option>
              <option value="Catering">Catering</option>
              <option value="Retail">Retail</option>
            </select>
          </label>

          <label>
            Estado
            <select
              value={newClient.status}
              onChange={(event) => setNewClient({ ...newClient, status: event.target.value })}
              required
            >
              <option value="Prospecto">Prospecto</option>
              <option value="Activo">Activo</option>
              <option value="Pendiente">Pendiente</option>
            </select>
          </label>

          <label className="wide-field">
            Direccion
            <input
              type="text"
              value={newClient.address}
              onChange={(event) => setNewClient({ ...newClient, address: event.target.value })}
              placeholder="Calle, numero, ciudad"
              required
            />
          </label>

          <button type="submit">Crear cliente</button>
        </form>

        {clientMessage && <p className="success-message">{clientMessage}</p>}
        {clientError && <p className="form-error">{clientError}</p>}
      </div>

      <div className="client-detail-grid">
        {clients.map((client) => (
          <article className="client-card" key={client.id}>
            <div className="client-card-header">
              <div>
                <h3>{client.name}</h3>
                <p>{client.contact}</p>
              </div>
              {renderStatus(client.status)}
            </div>
            <dl>
              <div>
                <dt>Ventas total</dt>
                <dd>{formatCurrency(client.totalSales || 0)}</dd>
              </div>
              <div>
                <dt>Pedidos</dt>
                <dd>{client.ordersCount}</dd>
              </div>
              <div>
                <dt>Ultima compra</dt>
                <dd>{formatDate(client.lastOrderDate)}</dd>
              </div>
              <div>
                <dt>Contacto</dt>
                <dd>{client.phone}</dd>
              </div>
            </dl>
            <p className="client-address">{client.email}</p>
            <p className="client-address">{client.address}</p>
            <button
              type="button"
              className="edit-link"
              onClick={() => getClientHistory(client.id)}
            >
              Ver historial
            </button>
            {clientHistories[client.id] && (
              <div className="client-history">
                <div>
                  <span>Ventas</span>
                  <strong>{clientHistories[client.id].sales.length}</strong>
                </div>
                <div>
                  <span>Pedidos</span>
                  <strong>{clientHistories[client.id].orders.length}</strong>
                </div>
                <div>
                  <span>Actividades</span>
                  <strong>{clientHistories[client.id].activities.length}</strong>
                </div>
                <p>
                  {clientHistories[client.id].sales[0]
                    ? `Ultima venta: ${formatCurrency(clientHistories[client.id].sales[0].total)}`
                    : 'Sin ventas registradas'}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>

      {renderClientsTable({ detailed: true })}
    </>
  );

  const renderDashboard = () => (
    <>
      <div className="dashboard-hero">
        <div>
          <p>Resumen general</p>
          <h2>Operacion comercial</h2>
        </div>
        <div className="dashboard-hero-metric">
          <span>Ventas clientes</span>
          <strong>{formatCurrency(totalClientSales)}</strong>
        </div>
      </div>

      <div className="stats-grid dashboard-stats">
        <article className="stat-card">
          <span>Clientes activos</span>
          <strong>{clients.filter((client) => client.status === 'Activo').length}</strong>
        </article>
        <article className="stat-card">
          <span>Clientes totales</span>
          <strong>{clients.length}</strong>
        </article>
        <article className="stat-card">
          <span>Pedidos abiertos</span>
          <strong>{pendingOrders.length}</strong>
        </article>
        <article className="stat-card">
          <span>Stock bajo</span>
          <strong>{lowStockItems.length}</strong>
        </article>
        <article className="stat-card">
          <span>Valor pedidos</span>
          <strong>{formatCurrency(totalOrderSales)}</strong>
        </article>
        <article className="stat-card">
          <span>Inventario</span>
          <strong>{formatCurrency(inventoryValue)}</strong>
        </article>
      </div>

      <div className="dashboard-charts">
        <section className="panel chart-panel">
          <h2>Ventas por cliente</h2>
          <div className="bar-chart">
            {clientSalesChartData.map((client) => {
              const value = Number(client.totalSales || 0);
              const height = Math.max((value / maxClientSales) * 100, 8);

              return (
                <div className="bar-chart-item" key={client.id}>
                  <div className="bar-chart-track">
                    <span style={{ height: `${height}%` }} />
                  </div>
                  <strong>{formatCurrency(value)}</strong>
                  <p>{client.name}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel chart-panel">
          <h2>Pedidos por estado</h2>
          <div className="horizontal-chart">
            {orderStatusData.map((item) => (
              <div className="horizontal-chart-row" key={item.status}>
                <div>
                  <span>{item.status}</span>
                  <strong>{item.count}</strong>
                </div>
                <div className="horizontal-chart-track">
                  <span style={{ width: `${Math.max((item.count / maxOrderStatusCount) * 100, 8)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel chart-panel">
          <h2>Salud de inventario</h2>
          <div className="donut-chart-wrap">
            <div
              className="donut-chart"
              style={{
                background: `conic-gradient(#2563eb 0 ${(
                  inventoryHealth.available / inventoryHealth.total
                ) * 100}%, #f59e0b 0 100%)`,
              }}
            >
              <span>{inventory.length}</span>
            </div>
            <div className="chart-legend">
              <span><i className="legend-available" /> Disponible: {inventoryHealth.available}</span>
              <span><i className="legend-low" /> Stock bajo: {inventoryHealth.low}</span>
            </div>
          </div>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-header">
            <h2>Top clientes</h2>
            <button type="button" className="secondary-button" onClick={() => setActivePage('clients')}>
              Ver clientes
            </button>
          </div>
          <div className="rank-list">
            {topClients.map((client, index) => (
              <article key={client.id} className="rank-item">
                <span>{index + 1}</span>
                <div>
                  <h3>{client.name}</h3>
                  <p>{client.ordersCount} pedidos / {client.status}</p>
                </div>
                <strong>{formatCurrency(client.totalSales || 0)}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Pedidos recientes</h2>
            <button type="button" className="secondary-button" onClick={() => setActivePage('orders')}>
              Ver pedidos
            </button>
          </div>
          <div className="summary-list">
            {orders.slice(0, 3).map((order) => (
              <article key={order.id} className="summary-item">
                <div>
                  <h3>{order.id} / {order.client}</h3>
                  <p>{formatDate(order.deliveryDate)} / {order.deliveryWindow}</p>
                </div>
                <div className="summary-meta">
                  <strong>{formatCurrency(order.total)}</strong>
                  {renderStatus(order.status)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Actividades urgentes</h2>
            <button type="button" className="secondary-button" onClick={() => setActivePage('activities')}>
              Ver actividades
            </button>
          </div>
          <div className="summary-list">
            {urgentActivities.map((activity) => (
              <article key={activity.id} className="summary-item">
                <div>
                  <h3>{activity.title}</h3>
                  <p>{activity.client} / {activity.owner}</p>
                </div>
                <div className="summary-meta">
                  <strong>{activity.dueTime}</strong>
                  {renderStatus(activity.status)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Alertas de inventario</h2>
            <button type="button" className="secondary-button" onClick={() => setActivePage('inventory')}>
              Ver inventario
            </button>
          </div>
          <div className="summary-list">
            {lowStockItems.map((item) => (
              <article key={item.id} className="summary-item">
                <div>
                  <h3>{item.product}</h3>
                  <p>{item.location} / minimo {item.minStock} {item.unit}</p>
                </div>
                <div className="summary-meta">
                  <strong>{item.stock} {item.unit}</strong>
                  {renderStatus(item.status)}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="panel">
        <h2>Vista rapida</h2>
        <div className="dashboard-quick-grid">
          <article>
            <span>Proxima entrega</span>
            <strong>{orders[0].client}</strong>
            <p>{formatDate(orders[0].deliveryDate)} / {orders[0].deliveryWindow}</p>
          </article>
          <article>
            <span>Actividad clave</span>
            <strong>{urgentActivities[0]?.client || 'Sin pendientes'}</strong>
            <p>{urgentActivities[0]?.nextStep || 'No hay actividades urgentes'}</p>
          </article>
          <article>
            <span>Producto critico</span>
            <strong>{lowStockItems[0]?.product || 'Sin alertas'}</strong>
            <p>
              {lowStockItems[0]
                ? `${lowStockItems[0].stock} ${lowStockItems[0].unit} disponibles`
                : 'Inventario estable'}
            </p>
          </article>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Clientes recientes</h2>
          <button type="button" className="secondary-button" onClick={getClients}>
            Actualizar
          </button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Contacto</th>
              <th>Pedidos</th>
              <th>Ventas total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>{client.name}</td>
                <td>{client.contact}</td>
                <td>{client.ordersCount}</td>
                <td>{formatCurrency(client.totalSales || 0)}</td>
                <td>{renderStatus(client.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderActivities = () => {
    const getSaleProcess = (sale) => {
      const relatedOrder = orders.find((order) => order.id === sale.generatedOrderId);
      const isPaid = sale.paymentStatus === 'Pagado';
      const isDelivered = relatedOrder?.status === 'Entregado';

      return {
        relatedOrder,
        currentStage: !isPaid ? 'Cobranza' : isDelivered ? 'Completada' : 'Entrega',
        steps: [
          {
            label: 'Venta',
            detail: formatDate(sale.saleDate),
            state: 'completed',
          },
          {
            label: 'Pedido',
            detail: sale.generatedOrderId,
            state: relatedOrder ? 'completed' : 'active',
          },
          {
            label: 'Inventario',
            detail: `${sale.quantity} ${sale.unit}`,
            state: 'completed',
          },
          {
            label: 'Pago',
            detail: sale.paymentStatus,
            state: isPaid ? 'completed' : 'active',
          },
          {
            label: 'Entrega',
            detail: formatDate(sale.deliveryDate),
            state: isDelivered ? 'completed' : 'pending',
          },
        ],
      };
    };

    return (
      <>
      <div className="stats-grid activity-stats">
        <article className="stat-card">
          <span>Actividades abiertas</span>
          <strong>{activities.length}</strong>
        </article>
        <article className="stat-card">
          <span>Alta prioridad</span>
          <strong>{activities.filter((activity) => activity.priority === 'Alta').length}</strong>
        </article>
        <article className="stat-card">
          <span>Pendientes</span>
          <strong>{activities.filter((activity) => activity.status === 'Pendiente').length}</strong>
        </article>
        <article className="stat-card">
          <span>En proceso</span>
          <strong>{activities.filter((activity) => activity.status === 'En proceso').length}</strong>
        </article>
        <article className="stat-card">
          <span>Ventas en flujo</span>
          <strong>{sales.length}</strong>
        </article>
        <article className="stat-card">
          <span>Por cobranza</span>
          <strong>{sales.filter((sale) => sale.paymentStatus !== 'Pagado').length}</strong>
        </article>
      </div>

      <div className="panel">
        <h2>Agregar actividad</h2>
        <form className="activity-form" onSubmit={handleCreateActivity}>
          <label>
            Actividad
            <input
              type="text"
              value={newActivity.title}
              onChange={(event) => setNewActivity({ ...newActivity, title: event.target.value })}
              placeholder="Ej. Confirmar pedido"
              required
            />
          </label>

          <label>
            Cliente
            <select
              value={newActivity.client}
              onChange={(event) => setNewActivity({ ...newActivity, client: event.target.value })}
              required
            >
              <option value="">Seleccionar cliente</option>
              {clients.map((client) => (
                <option key={client.id} value={client.name}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Responsable
            <select
              value={newActivity.owner}
              onChange={(event) => setNewActivity({ ...newActivity, owner: event.target.value })}
              required
            >
              <option value="">Seleccionar area</option>
              {ownerOptions.map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>
          </label>

          <label>
            Fecha
            <input
              type="date"
              value={newActivity.dueDate}
              onChange={(event) => setNewActivity({ ...newActivity, dueDate: event.target.value })}
              required
            />
          </label>

          <label>
            Hora
            <input
              type="time"
              value={newActivity.dueTime}
              onChange={(event) => setNewActivity({ ...newActivity, dueTime: event.target.value })}
              required
            />
          </label>

          <label>
            Canal
            <select
              value={newActivity.channel}
              onChange={(event) => setNewActivity({ ...newActivity, channel: event.target.value })}
              required
            >
              <option value="">Seleccionar</option>
              <option value="Telefono">Telefono</option>
              <option value="Correo">Correo</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Visita">Visita</option>
              <option value="Videollamada">Videollamada</option>
            </select>
          </label>

          <label>
            Prioridad
            <select
              value={newActivity.priority}
              onChange={(event) => setNewActivity({ ...newActivity, priority: event.target.value })}
              required
            >
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Baja">Baja</option>
            </select>
          </label>

          <label>
            Estado
            <select
              value={newActivity.status}
              onChange={(event) => setNewActivity({ ...newActivity, status: event.target.value })}
              required
            >
              <option value="Pendiente">Pendiente</option>
              <option value="En proceso">En proceso</option>
              <option value="Programado">Programado</option>
            </select>
          </label>

          <label className="wide-field">
            Siguiente paso
            <input
              type="text"
              value={newActivity.nextStep}
              onChange={(event) => setNewActivity({ ...newActivity, nextStep: event.target.value })}
              placeholder="Describe el seguimiento"
              required
            />
          </label>

          <button type="submit">Crear actividad</button>
        </form>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Flujo de ventas</h2>
          <button type="button" className="secondary-button" onClick={() => setActivePage('sales')}>
            Ver ventas
          </button>
        </div>

        <div className="sale-process-grid">
          {sales.length === 0 ? (
            <article className="sale-process-empty">
              <h3>Sin ventas registradas</h3>
              <p>Las ventas apareceran aqui al registrarse en la seccion Ventas.</p>
            </article>
          ) : (
            sales.map((sale) => {
              const process = getSaleProcess(sale);

              return (
                <article className="sale-process-card" key={sale.id}>
                  <div className="sale-process-header">
                    <div>
                      <span>{sale.folio}</span>
                      <h3>{sale.client}</h3>
                      <p>{sale.product} / {formatCurrency(sale.total)}</p>
                    </div>
                    {renderStatus(process.currentStage)}
                  </div>

                  <div className="sale-process-steps">
                    {process.steps.map((step) => (
                      <div className={`sale-process-step ${step.state}`} key={`${sale.id}-${step.label}`}>
                        <span />
                        <div>
                          <strong>{step.label}</strong>
                          <p>{step.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <dl className="sale-process-meta">
                    <div>
                      <dt>Pedido</dt>
                      <dd>{sale.generatedOrderId}</dd>
                    </div>
                    <div>
                      <dt>Pago</dt>
                      <dd>{sale.paymentMethod}</dd>
                    </div>
                    <div>
                      <dt>Entrega</dt>
                      <dd>{sale.deliveryWindow}</dd>
                    </div>
                    <div>
                      <dt>Responsable</dt>
                      <dd>{sale.seller}</dd>
                    </div>
                  </dl>
                </article>
              );
            })
          )}
        </div>
      </div>

      <div className="activity-grid">
        {activities.map((activity) => (
          <article className="activity-card" key={activity.id}>
            <div className="activity-card-header">
              <div>
                <h3>{activity.title}</h3>
                <p>{activity.client}</p>
              </div>
              <span className={`priority priority-${activity.priority.toLowerCase()}`}>
                {activity.priority}
              </span>
            </div>

            <dl>
              <div>
                <dt>Responsable</dt>
                <dd>{activity.owner}</dd>
              </div>
              <div>
                <dt>Canal</dt>
                <dd>{activity.channel}</dd>
              </div>
              <div>
                <dt>Fecha</dt>
                <dd>{formatDate(activity.dueDate)}</dd>
              </div>
              <div>
                <dt>Hora</dt>
                <dd>{activity.dueTime}</dd>
              </div>
            </dl>

            <p className="activity-note">{activity.nextStep}</p>
            <div className="activity-footer">{renderStatus(activity.status)}</div>
          </article>
        ))}
      </div>

      <div className="panel">
        <h2>Detalle de actividades</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Actividad</th>
              <th>Cliente</th>
              <th>Responsable</th>
              <th>Canal</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Prioridad</th>
              <th>Estado</th>
              <th>Siguiente paso</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <tr key={activity.id}>
                <td>{activity.title}</td>
                <td>{activity.client}</td>
                <td>{activity.owner}</td>
                <td>{activity.channel}</td>
                <td>{formatDate(activity.dueDate)}</td>
                <td>{activity.dueTime}</td>
                <td>
                  <span className={`priority priority-${activity.priority.toLowerCase()}`}>
                    {activity.priority}
                  </span>
                </td>
                <td>{renderStatus(activity.status)}</td>
                <td>{activity.nextStep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
    );
  };

  const renderOrders = () => (
    <>
      <div className="stats-grid order-stats">
        <article className="stat-card">
          <span>Pedidos registrados</span>
          <strong>{orders.length}</strong>
        </article>
        <article className="stat-card">
          <span>Valor total</span>
          <strong>{formatCurrency(totalOrderSales)}</strong>
        </article>
        <article className="stat-card">
          <span>Por entregar</span>
          <strong>{orders.filter((order) => order.status !== 'Entregado').length}</strong>
        </article>
        <article className="stat-card">
          <span>Pagados</span>
          <strong>{orders.filter((order) => order.paymentStatus === 'Pagado').length}</strong>
        </article>
      </div>

      <div className="section-actions">
        <button type="button" className="secondary-button" onClick={handleRefreshOrdersFromActivities}>
          Actualizar pedidos desde Actividades
        </button>
        {orderMessage && <p className="muted-text">{orderMessage}</p>}
        {orderUpdateMessage && <p className="success-message inline-message">{orderUpdateMessage}</p>}
      </div>

      <div className="order-grid">
        {orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div className="order-card-header">
              <div>
                <span>{order.id}</span>
                <h3>{order.client}</h3>
                <p>{order.contact}</p>
              </div>
              <span className={`priority priority-${order.priority.toLowerCase()}`}>
                {order.priority}
              </span>
            </div>

            <dl>
              <div>
                <dt>Total</dt>
                <dd>{formatCurrency(order.total)}</dd>
              </div>
              <div>
                <dt>Pago</dt>
                <dd>{order.paymentStatus}</dd>
              </div>
              <div>
                <dt>Entrega</dt>
                <dd>{formatDate(order.deliveryDate)}</dd>
              </div>
              <div>
                <dt>Horario</dt>
                <dd>{order.deliveryWindow}</dd>
              </div>
            </dl>

            <ul className="order-items">
              {order.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="order-note">{order.notes}</p>
            <div className="order-footer">
              {renderStatus(order.status)}
              <span>{order.owner}</span>
            </div>

            <div className="order-edit-row">
              <label>
                Estado
                <select
                  value={order.status}
                  onChange={(event) => handleUpdateOrder(order.id, { status: event.target.value })}
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Preparando">Preparando</option>
                  <option value="En ruta">En ruta</option>
                  <option value="Entregado">Entregado</option>
                </select>
              </label>

              <label>
                Pago
                <select
                  value={order.paymentStatus}
                  onChange={(event) => handleUpdateOrder(order.id, { paymentStatus: event.target.value })}
                >
                  <option value="Pagado">Pagado</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Credito">Credito</option>
                </select>
              </label>
            </div>
          </article>
        ))}
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Detalle de pedidos</h2>
          <button type="button" className="secondary-button" onClick={handleRefreshOrdersFromActivities}>
            Actualizar
          </button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Cliente</th>
              <th>Creado</th>
              <th>Entrega</th>
              <th>Horario</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Pago</th>
              <th>Responsable</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.client}</td>
                <td>{formatDate(order.createdAt)}</td>
                <td>{formatDate(order.deliveryDate)}</td>
                <td>{order.deliveryWindow}</td>
                <td>{order.items.join(', ')}</td>
                <td>{formatCurrency(order.total)}</td>
                <td>{order.paymentStatus}</td>
                <td>{order.owner}</td>
                <td>{renderStatus(order.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderSales = () => {
    const selectedSaleClient = clients.find((client) => Number(client.id) === Number(newSale.clientId));
    const selectedSaleProduct = products.find((product) => Number(product.id) === Number(newSale.productId));
    const selectedInventoryItem = inventory.find((item) => item.product === selectedSaleProduct?.name);
    const previewQuantity = Number(newSale.quantity || 0);
    const previewTotal = selectedSaleProduct ? previewQuantity * Number(selectedSaleProduct.salePrice || 0) : 0;
    const previewProfit = selectedSaleProduct
      ? previewTotal - (previewQuantity * Number(selectedSaleProduct.unitCost || 0))
      : 0;

    return (
      <>
      <div className="stats-grid sales-stats">
        <article className="stat-card">
          <span>Ventas registradas</span>
          <strong>{sales.length}</strong>
        </article>
        <article className="stat-card">
          <span>Total vendido</span>
          <strong>{formatCurrency(totalSalesAmount)}</strong>
        </article>
        <article className="stat-card">
          <span>Unidades vendidas</span>
          <strong>{totalSoldUnits}</strong>
        </article>
        <article className="stat-card">
          <span>Pedidos generados</span>
          <strong>{orders.filter((order) => String(order.id).startsWith('P-V-')).length}</strong>
        </article>
        <article className="stat-card">
          <span>Ticket promedio</span>
          <strong>{formatCurrency(averageSaleAmount)}</strong>
        </article>
        <article className="stat-card">
          <span>Por cobrar</span>
          <strong>{formatCurrency(pendingSalesAmount)}</strong>
        </article>
      </div>

      <div className="sales-overview">
        <section className="panel sales-summary-panel">
          <h2>Indicadores de ventas</h2>
          <div className="sales-insight-grid">
            <article className="sales-insight-card">
              <span>Cliente principal</span>
              <strong>{topSalesClient?.client || 'Sin ventas'}</strong>
              <p>{topSalesClient ? formatCurrency(topSalesClient.amount) : formatCurrency(0)}</p>
            </article>
            <article className="sales-insight-card">
              <span>Producto mas vendido</span>
              <strong>{topSalesProduct?.product || 'Sin ventas'}</strong>
              <p>{topSalesProduct ? `${topSalesProduct.quantity} unidades` : '0 unidades'}</p>
            </article>
            <article className="sales-insight-card">
              <span>Margen bruto</span>
              <strong>{formatCurrency(grossSalesProfit)}</strong>
              <p>{totalSalesAmount ? `${Math.round((grossSalesProfit / totalSalesAmount) * 100)}%` : '0%'}</p>
            </article>
          </div>
        </section>

        <section className="panel sales-summary-panel">
          <h2>Pagos</h2>
          <div className="payment-status-list">
            {(salesByPaymentStatus.length ? salesByPaymentStatus : [
              { status: 'Pagado', count: 0, amount: 0 },
              { status: 'Pendiente', count: 0, amount: 0 },
              { status: 'Credito', count: 0, amount: 0 },
            ]).map((item) => (
              <div className="payment-status-row" key={item.status}>
                <div>
                  {renderStatus(item.status)}
                  <span>{item.count} venta(s)</span>
                </div>
                <strong>{formatCurrency(item.amount)}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="panel">
        <h2>Registrar venta</h2>
        <form className="sales-form" onSubmit={handleCreateSale}>
          <label>
            Cliente
            <select
              value={newSale.clientId}
              onChange={(event) => setNewSale({ ...newSale, clientId: event.target.value })}
              required
            >
              <option value="">Seleccionar cliente</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Producto
            <select
              value={newSale.productId}
              onChange={(event) => setNewSale({ ...newSale, productId: event.target.value })}
              required
            >
              <option value="">Seleccionar producto</option>
              {products
                .filter((product) => product.status === 'Activo')
                .map((product) => {
                  const item = inventory.find((inventoryProduct) => inventoryProduct.product === product.name);

                  return (
                    <option key={product.id} value={product.id}>
                      {product.name} / {formatCurrency(product.salePrice)} / {item?.stock ?? 0} {product.unit}
                    </option>
                  );
                })}
            </select>
          </label>

          <label>
            Cantidad
            <input
              type="number"
              min="1"
              value={newSale.quantity}
              onChange={(event) => setNewSale({ ...newSale, quantity: event.target.value })}
              required
            />
          </label>

          <label>
            Pago
            <select
              value={newSale.paymentStatus}
              onChange={(event) => setNewSale({ ...newSale, paymentStatus: event.target.value })}
              required
            >
              <option value="Pagado">Pagado</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Credito">Credito</option>
            </select>
          </label>

          <label>
            Metodo
            <select
              value={newSale.paymentMethod}
              onChange={(event) => setNewSale({ ...newSale, paymentMethod: event.target.value })}
              required
            >
              <option value="Transferencia">Transferencia</option>
              <option value="Efectivo">Efectivo</option>
              <option value="Tarjeta">Tarjeta</option>
              <option value="Credito">Credito</option>
            </select>
          </label>

          <label>
            Entrega
            <input
              type="date"
              value={newSale.deliveryDate}
              onChange={(event) => setNewSale({ ...newSale, deliveryDate: event.target.value })}
              required
            />
          </label>

          <label>
            Horario
            <select
              value={newSale.deliveryWindow}
              onChange={(event) => setNewSale({ ...newSale, deliveryWindow: event.target.value })}
              required
            >
              <option value="09:00 - 11:00">09:00 - 11:00</option>
              <option value="11:00 - 13:00">11:00 - 13:00</option>
              <option value="13:00 - 15:00">13:00 - 15:00</option>
              <option value="15:00 - 17:00">15:00 - 17:00</option>
            </select>
          </label>

          <label className="wide-field">
            Observaciones
            <input
              type="text"
              value={newSale.notes}
              onChange={(event) => setNewSale({ ...newSale, notes: event.target.value })}
              placeholder="Detalle de entrega, empaque o cobranza"
            />
          </label>

          <button type="submit">Registrar venta</button>
        </form>

        {(selectedSaleClient || selectedSaleProduct) && (
          <div className="sale-preview">
            <article>
              <span>Cliente</span>
              <strong>{selectedSaleClient?.name || 'Pendiente'}</strong>
              <p>{selectedSaleClient?.category || 'Sin categoria'}</p>
            </article>
            <article>
              <span>Stock</span>
              <strong>
                {selectedInventoryItem ? `${selectedInventoryItem.stock} ${selectedInventoryItem.unit}` : 'Sin inventario'}
              </strong>
              <p>{selectedInventoryItem?.location || 'Sin ubicacion'}</p>
            </article>
            <article>
              <span>Total estimado</span>
              <strong>{formatCurrency(previewTotal)}</strong>
              <p>Margen {formatCurrency(previewProfit)}</p>
            </article>
          </div>
        )}

        {saleMessage && <p className="success-message">{saleMessage}</p>}
        {saleError && <p className="form-error">{saleError}</p>}
      </div>

      <div className="sales-grid">
        {sales.map((sale) => (
          <article className="sale-card" key={sale.id}>
            <div className="sale-card-header">
              <div>
                <span>{sale.folio}</span>
                <h3>{sale.client}</h3>
                <p>{sale.product}</p>
              </div>
              {renderStatus(sale.paymentStatus)}
            </div>

            <dl>
              <div>
                <dt>Total</dt>
                <dd>{formatCurrency(sale.total)}</dd>
              </div>
              <div>
                <dt>Cantidad</dt>
                <dd>{sale.quantity} {sale.unit}</dd>
              </div>
              <div>
                <dt>Venta</dt>
                <dd>{formatDate(sale.saleDate)}</dd>
              </div>
              <div>
                <dt>Entrega</dt>
                <dd>{formatDate(sale.deliveryDate)}</dd>
              </div>
              <div>
                <dt>Metodo</dt>
                <dd>{sale.paymentMethod}</dd>
              </div>
              <div>
                <dt>Margen</dt>
                <dd>{formatCurrency(sale.grossProfit || 0)}</dd>
              </div>
            </dl>

            {sale.notes && <p className="sale-note">{sale.notes}</p>}

            <div className="sale-footer">
              <span>{sale.generatedOrderId}</span>
              <span>{sale.seller}</span>
            </div>

            <button
              type="button"
              className="invoice-button"
              onClick={() => handleGenerateInvoice(sale)}
            >
              Factura PDF
            </button>
          </article>
        ))}
      </div>

      <div className="panel">
        <h2>Detalle de ventas</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Cliente</th>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Precio</th>
              <th>Total</th>
              <th>Margen</th>
              <th>Venta</th>
              <th>Entrega</th>
              <th>Pago</th>
              <th>Metodo</th>
              <th>Pedido</th>
              <th>Vendedor</th>
              <th>Observaciones</th>
              <th>Factura</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.folio}</td>
                <td>{sale.client}</td>
                <td>{sale.product}</td>
                <td>{sale.quantity} {sale.unit}</td>
                <td>{formatCurrency(sale.unitPrice)}</td>
                <td>{formatCurrency(sale.total)}</td>
                <td>{formatCurrency(sale.grossProfit || 0)}</td>
                <td>{formatDate(sale.saleDate)}</td>
                <td>{formatDate(sale.deliveryDate)}</td>
                <td>{sale.paymentStatus}</td>
                <td>{sale.paymentMethod}</td>
                <td>{sale.generatedOrderId}</td>
                <td>{sale.seller}</td>
                <td>{sale.notes || 'Sin observaciones'}</td>
                <td>
                  <button
                    type="button"
                    className="edit-link compact"
                    onClick={() => handleGenerateInvoice(sale)}
                  >
                    PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
    );
  };

  const renderInventory = () => (
    <>
      <div className="stats-grid inventory-stats">
        <article className="stat-card">
          <span>Productos</span>
          <strong>{inventory.length}</strong>
        </article>
        <article className="stat-card">
          <span>Valor inventario</span>
          <strong>{formatCurrency(inventoryValue)}</strong>
        </article>
        <article className="stat-card">
          <span>Stock bajo</span>
          <strong>{inventory.filter((item) => item.stock <= item.minStock).length}</strong>
        </article>
        <article className="stat-card">
          <span>Unidades totales</span>
          <strong>{inventory.reduce((total, item) => total + item.stock, 0)} kg</strong>
        </article>
      </div>

      <div className="inventory-grid">
        {inventory.map((item) => {
          const stockPercentage = Math.min(Math.round((item.stock / item.minStock) * 100), 160);

          return (
            <article className="inventory-card" key={item.id}>
              <div className="inventory-card-header">
                <div>
                  <h3>{item.product}</h3>
                  <p>{item.category} / {item.location}</p>
                </div>
                {renderStatus(item.status)}
              </div>

              <div className="stock-meter" aria-label={`Stock de ${item.product}`}>
                <span style={{ width: `${Math.min(stockPercentage, 100)}%` }} />
              </div>

              <dl>
                <div>
                  <dt>Existencia</dt>
                  <dd>{item.stock} {item.unit}</dd>
                </div>
                <div>
                  <dt>Minimo</dt>
                  <dd>{item.minStock} {item.unit}</dd>
                </div>
                <div>
                  <dt>Valor</dt>
                  <dd>{formatCurrency(item.stock * item.unitCost)}</dd>
                </div>
                <div>
                  <dt>Caducidad</dt>
                  <dd>{formatDate(item.expirationDate)}</dd>
                </div>
              </dl>

              <p className="inventory-note">{item.supplier} / Lote {item.lot}</p>
            </article>
          );
        })}
      </div>

      <div className="panel">
        <h2>Detalle de inventario</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoria</th>
              <th>Existencia</th>
              <th>Minimo</th>
              <th>Costo unitario</th>
              <th>Valor</th>
              <th>Proveedor</th>
              <th>Ubicacion</th>
              <th>Lote</th>
              <th>Caducidad</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.id}>
                <td>{item.product}</td>
                <td>{item.category}</td>
                <td>{item.stock} {item.unit}</td>
                <td>{item.minStock} {item.unit}</td>
                <td>{formatCurrency(item.unitCost)}</td>
                <td>{formatCurrency(item.stock * item.unitCost)}</td>
                <td>{item.supplier}</td>
                <td>{item.location}</td>
                <td>{item.lot}</td>
                <td>{formatDate(item.expirationDate)}</td>
                <td>{renderStatus(item.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderProducts = () => (
    <>
      <div className="stats-grid product-stats">
        <article className="stat-card">
          <span>Productos activos</span>
          <strong>{products.filter((product) => product.status === 'Activo').length}</strong>
        </article>
        <article className="stat-card">
          <span>Categorias</span>
          <strong>{new Set(products.map((product) => product.category)).size}</strong>
        </article>
        <article className="stat-card">
          <span>Precio promedio</span>
          <strong>{formatCurrency(products.length ? productCatalogValue / products.length : 0)}</strong>
        </article>
        <article className="stat-card">
          <span>Margen promedio</span>
          <strong>
            {products.length
              ? Math.round(
                products.reduce(
                  (total, product) => total + ((product.salePrice - product.unitCost) / product.salePrice) * 100,
                  0
                ) / products.length
              )
              : 0}%
          </strong>
        </article>
      </div>

      <div className="panel">
        <h2>Agregar producto</h2>
        <form className="product-form" onSubmit={handleCreateProduct}>
          <label>
            SKU
            <input
              type="text"
              value={newProduct.sku}
              onChange={(event) => setNewProduct({ ...newProduct, sku: event.target.value })}
              placeholder="CAM-PAC-006"
              required
            />
          </label>

          <label>
            Producto
            <input
              type="text"
              value={newProduct.name}
              onChange={(event) => setNewProduct({ ...newProduct, name: event.target.value })}
              placeholder="Nombre del producto"
              required
            />
          </label>

          <label>
            Categoria
            <select
              value={newProduct.category}
              onChange={(event) => setNewProduct({ ...newProduct, category: event.target.value })}
              required
            >
              <option value="">Seleccionar</option>
              <option value="Mariscos">Mariscos</option>
              <option value="Pescados">Pescados</option>
              <option value="Congelados">Congelados</option>
              <option value="Procesados">Procesados</option>
            </select>
          </label>

          <label>
            Unidad
            <select
              value={newProduct.unit}
              onChange={(event) => setNewProduct({ ...newProduct, unit: event.target.value })}
              required
            >
              <option value="kg">kg</option>
              <option value="pieza">pieza</option>
              <option value="caja">caja</option>
            </select>
          </label>

          <label>
            Precio venta
            <input
              type="number"
              min="0"
              value={newProduct.salePrice}
              onChange={(event) => setNewProduct({ ...newProduct, salePrice: event.target.value })}
              required
            />
          </label>

          <label>
            Costo
            <input
              type="number"
              min="0"
              value={newProduct.unitCost}
              onChange={(event) => setNewProduct({ ...newProduct, unitCost: event.target.value })}
              required
            />
          </label>

          <label>
            Proveedor
            <input
              type="text"
              value={newProduct.supplier}
              onChange={(event) => setNewProduct({ ...newProduct, supplier: event.target.value })}
              placeholder="Nombre del proveedor"
              required
            />
          </label>

          <label>
            Estado
            <select
              value={newProduct.status}
              onChange={(event) => setNewProduct({ ...newProduct, status: event.target.value })}
              required
            >
              <option value="Activo">Activo</option>
              <option value="Pendiente">Pendiente</option>
            </select>
          </label>

          <label className="wide-field">
            Descripcion
            <input
              type="text"
              value={newProduct.description}
              onChange={(event) => setNewProduct({ ...newProduct, description: event.target.value })}
              placeholder="Descripcion comercial del producto"
              required
            />
          </label>

          <button type="submit">Crear producto</button>
        </form>
        {productMessage && <p className="success-message">{productMessage}</p>}
      </div>

      {user.role === 'admin' && (
        <div className="panel">
          <h2>Eliminar producto</h2>
          <form className="delete-product-form" onSubmit={handleDeleteProduct}>
            <label>
              Producto
              <select
                value={productDeletion.productId}
                onChange={(event) => setProductDeletion({
                  ...productDeletion,
                  productId: event.target.value,
                })}
                required
              >
                <option value="">Seleccionar producto</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.sku} / {product.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="wide-field">
              Causa de eliminacion
              <input
                type="text"
                value={productDeletion.reason}
                onChange={(event) => setProductDeletion({
                  ...productDeletion,
                  reason: event.target.value,
                })}
                placeholder="Ej. Producto descontinuado por proveedor"
                required
              />
            </label>

            <button type="submit" className="danger-button">Eliminar producto</button>
          </form>
        </div>
      )}

      <div className="product-grid">
        {products.map((product) => {
          const margin = Math.round(((product.salePrice - product.unitCost) / product.salePrice) * 100);

          return (
            <article className="product-card" key={product.id}>
              <div className="product-card-header">
                <div>
                  <span>{product.sku}</span>
                  <h3>{product.name}</h3>
                  <p>{product.category} / {product.unit}</p>
                </div>
                {renderStatus(product.status)}
              </div>

              <dl>
                <div>
                  <dt>Precio venta</dt>
                  <dd>{formatCurrency(product.salePrice)}</dd>
                </div>
                <div>
                  <dt>Costo</dt>
                  <dd>{formatCurrency(product.unitCost)}</dd>
                </div>
                <div>
                  <dt>Margen</dt>
                  <dd>{margin}%</dd>
                </div>
                <div>
                  <dt>Proveedor</dt>
                  <dd>{product.supplier}</dd>
                </div>
              </dl>

              <p className="product-description">{product.description}</p>
              {user.role === 'admin' && (
                <button
                  type="button"
                  className="danger-link"
                  onClick={() => setProductDeletion({
                    productId: String(product.id),
                    reason: '',
                  })}
                >
                  Seleccionar para eliminar
                </button>
              )}
            </article>
          );
        })}
      </div>

      <div className="panel">
        <h2>Catalogo de productos</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Producto</th>
              <th>Categoria</th>
              <th>Unidad</th>
              <th>Precio venta</th>
              <th>Costo</th>
              <th>Margen</th>
              <th>Proveedor</th>
              <th>Estado</th>
              {user.role === 'admin' && <th>Accion</th>}
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const margin = Math.round(((product.salePrice - product.unitCost) / product.salePrice) * 100);

              return (
                <tr key={product.id}>
                  <td>{product.sku}</td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.unit}</td>
                  <td>{formatCurrency(product.salePrice)}</td>
                  <td>{formatCurrency(product.unitCost)}</td>
                  <td>{margin}%</td>
                  <td>{product.supplier}</td>
                  <td>{renderStatus(product.status)}</td>
                  {user.role === 'admin' && (
                    <td>
                      <button
                        type="button"
                        className="danger-link compact"
                        onClick={() => setProductDeletion({
                          productId: String(product.id),
                          reason: '',
                        })}
                      >
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {user.role === 'admin' && deletedProducts.length > 0 && (
        <div className="panel">
          <h2>Historial de productos eliminados</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Producto</th>
                <th>Fecha</th>
                <th>Causa</th>
              </tr>
            </thead>
            <tbody>
              {deletedProducts.map((product) => (
                <tr key={`${product.id}-${product.deletedAt}`}>
                  <td>{product.sku}</td>
                  <td>{product.name}</td>
                  <td>{formatDate(product.deletedAt)}</td>
                  <td>{product.deletionReason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );

  const renderReports = () => {
    const productReport = reports?.byProduct || Object.values(sales.reduce((totals, sale) => ({
      ...totals,
      [sale.product]: {
        product: sale.product,
        quantity: (totals[sale.product]?.quantity || 0) + Number(sale.quantity || 0),
        total: (totals[sale.product]?.total || 0) + Number(sale.total || 0),
      },
    }), {}));
    const clientReport = reports?.byClient || Object.values(sales.reduce((totals, sale) => ({
      ...totals,
      [sale.client]: {
        client: sale.client,
        count: (totals[sale.client]?.count || 0) + 1,
        total: (totals[sale.client]?.total || 0) + Number(sale.total || 0),
      },
    }), {}));
    const sellerReport = reports?.bySeller || Object.values(sales.reduce((totals, sale) => ({
      ...totals,
      [sale.seller]: {
        seller: sale.seller,
        count: (totals[sale.seller]?.count || 0) + 1,
        total: (totals[sale.seller]?.total || 0) + Number(sale.total || 0),
      },
    }), {}));
    const reportTotals = reports?.totals || {
      sales: totalSalesAmount,
      grossProfit: grossSalesProfit,
      pendingCollections: pendingSalesAmount,
      clients: clients.length,
      orders: orders.length,
      products: products.length,
    };

    return (
      <>
        <div className="stats-grid report-stats">
          <article className="stat-card">
            <span>Ventas</span>
            <strong>{formatCurrency(reportTotals.sales)}</strong>
          </article>
          <article className="stat-card">
            <span>Margen bruto</span>
            <strong>{formatCurrency(reportTotals.grossProfit)}</strong>
          </article>
          <article className="stat-card">
            <span>Por cobrar</span>
            <strong>{formatCurrency(reportTotals.pendingCollections)}</strong>
          </article>
          <article className="stat-card">
            <span>Clientes</span>
            <strong>{reportTotals.clients}</strong>
          </article>
          <article className="stat-card">
            <span>Pedidos</span>
            <strong>{reportTotals.orders}</strong>
          </article>
          <article className="stat-card">
            <span>Productos</span>
            <strong>{reportTotals.products}</strong>
          </article>
        </div>

        <div className="reports-grid">
          <section className="panel">
            <div className="panel-header">
              <h2>Ventas por producto</h2>
              <button type="button" className="secondary-button" onClick={getReports}>
                Actualizar
              </button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {productReport.map((item) => (
                  <tr key={item.product}>
                    <td>{item.product}</td>
                    <td>{item.quantity}</td>
                    <td>{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <h2>Ventas por cliente</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Ventas</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {clientReport.map((item) => (
                  <tr key={item.client}>
                    <td>{item.client}</td>
                    <td>{item.count}</td>
                    <td>{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <h2>Ventas por vendedor</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Vendedor</th>
                  <th>Ventas</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {sellerReport.map((item) => (
                  <tr key={item.seller}>
                    <td>{item.seller}</td>
                    <td>{item.count}</td>
                    <td>{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <div className="panel report-export-panel">
          <div className="panel-header">
            <h2>Reporte mensual</h2>
            <button type="button" className="secondary-button" onClick={getReports}>
              Actualizar
            </button>
          </div>

          <form className="report-export-form" onSubmit={handleGenerateMonthlyReport}>
            <label>
              Mes
              <input
                type="month"
                value={reportMonth}
                onChange={(event) => setReportMonth(event.target.value)}
                required
              />
            </label>

            <label>
              Formato
              <select
                value={reportFormat}
                onChange={(event) => setReportFormat(event.target.value)}
                required
              >
                <option value="CSV">CSV</option>
                <option value="PDF">PDF</option>
              </select>
            </label>

            <button type="submit">Generar reporte</button>
          </form>

          <div className="report-export-summary">
            <article>
              <span>Ventas del mes</span>
              <strong>{getMonthlySales().length}</strong>
            </article>
            <article>
              <span>Total mensual</span>
              <strong>
                {formatCurrency(getMonthlySales().reduce((total, sale) => total + Number(sale.total || 0), 0))}
              </strong>
            </article>
            <article>
              <span>Por cobrar</span>
              <strong>
                {formatCurrency(
                  getMonthlySales()
                    .filter((sale) => sale.paymentStatus !== 'Pagado')
                    .reduce((total, sale) => total + Number(sale.total || 0), 0)
                )}
              </strong>
            </article>
          </div>
        </div>
      </>
    );
  };

  const renderUsers = () => (
    <>
      {user.role !== 'admin' ? (
        <div className="panel">
          <h2>Usuarios</h2>
          <p className="muted-text">Solo el administrador puede gestionar usuarios.</p>
        </div>
      ) : (
        <>
          <div className="stats-grid user-stats">
            <article className="stat-card">
              <span>Usuarios activos</span>
              <strong>{systemUsers.filter((systemUser) => systemUser.status === 'Activo').length}</strong>
            </article>
            <article className="stat-card">
              <span>Roles registrados</span>
              <strong>{new Set(systemUsers.map((systemUser) => systemUser.role)).size}</strong>
            </article>
            <article className="stat-card">
              <span>Administradores</span>
              <strong>{systemUsers.filter((systemUser) => systemUser.role === 'admin').length}</strong>
            </article>
            <article className="stat-card">
              <span>Permisos asignados</span>
              <strong>
                {systemUsers.reduce(
                  (total, systemUser) => total + (systemUser.permissions?.length || 0),
                  0
                )}
              </strong>
            </article>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>{editingUserId ? 'Editar usuario' : 'Agregar usuario'}</h2>
              <button type="button" className="secondary-button" onClick={getUsers}>
                Actualizar
              </button>
            </div>

            <form className="user-form" onSubmit={handleCreateUser}>
              <label>
                Nombre
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(event) => setNewUser({ ...newUser, name: event.target.value })}
                  placeholder="Ej. Kenia Yazmin"
                  required
                />
              </label>

              <label>
                Correo
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(event) => setNewUser({ ...newUser, email: event.target.value })}
                  placeholder="usuario@pacificsuppliers.mx"
                  required
                />
              </label>

              <label>
                Departamento
                <select
                  value={newUser.department}
                  onChange={(event) => setNewUser({ ...newUser, department: event.target.value })}
                  required
                >
                  <option value="">Seleccionar</option>
                  {departmentOptions.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Rol
                <select
                  value={newUser.role}
                  onChange={(event) => setNewUser({ ...newUser, role: event.target.value })}
                  required
                >
                  <option value="">Seleccionar</option>
                  {roleOptions.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                {editingUserId ? 'Nueva contrasena' : 'Contrasena'}
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(event) => setNewUser({ ...newUser, password: event.target.value })}
                  minLength="6"
                  placeholder={editingUserId ? 'Opcional' : ''}
                  required={!editingUserId}
                />
              </label>

              <div className="form-actions">
                <button type="submit">
                  {editingUserId ? 'Guardar cambios' : 'Crear usuario'}
                </button>
                {editingUserId && (
                  <button type="button" className="secondary-form-button" onClick={handleCancelUserEdit}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            {userMessage && <p className="success-message">{userMessage}</p>}
            {userError && <p className="form-error">{userError}</p>}
          </div>

          <div className="user-grid">
            {systemUsers.map((systemUser) => (
              <article className="user-card" key={systemUser.id}>
                <div className="user-card-header">
                  <div>
                    <h3>{systemUser.name}</h3>
                    <p>{systemUser.email}</p>
                  </div>
                  {renderStatus(systemUser.status)}
                </div>

                <dl>
                  <div>
                    <dt>Rol</dt>
                    <dd>{systemUser.role}</dd>
                  </div>
                  <div>
                    <dt>Departamento</dt>
                    <dd>{systemUser.department}</dd>
                  </div>
                  <div>
                    <dt>Creado</dt>
                    <dd>{formatDate(systemUser.createdAt)}</dd>
                  </div>
                  <div>
                    <dt>Ultimo acceso</dt>
                    <dd>
                      {systemUser.lastAccess === 'Sin acceso'
                        ? systemUser.lastAccess
                        : formatDate(systemUser.lastAccess)}
                    </dd>
                  </div>
                </dl>

                <div className="permission-list">
                  {(systemUser.permissions || []).map((permission) => (
                    <span key={permission}>{permission}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="edit-link"
                  onClick={() => handleEditUser(systemUser)}
                >
                  Editar usuario
                </button>
              </article>
            ))}
          </div>

          <div className="panel">
            <h2>Usuarios registrados</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Departamento</th>
                  <th>Rol</th>
                  <th>Permisos</th>
                  <th>Ultimo acceso</th>
                  <th>Estado</th>
                  <th>Accion</th>
                </tr>
              </thead>
              <tbody>
                {systemUsers.map((systemUser) => (
                  <tr key={systemUser.id}>
                    <td>{systemUser.name}</td>
                    <td>{systemUser.email}</td>
                    <td>{systemUser.department}</td>
                    <td>{systemUser.role}</td>
                    <td>{(systemUser.permissions || []).join(', ')}</td>
                    <td>
                      {systemUser.lastAccess === 'Sin acceso'
                        ? systemUser.lastAccess
                        : formatDate(systemUser.lastAccess)}
                    </td>
                    <td>{renderStatus(systemUser.status)}</td>
                    <td>
                      <button
                        type="button"
                        className="edit-link compact"
                        onClick={() => handleEditUser(systemUser)}
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );

  const renderContent = () => {
    if (activePage === 'clients') return renderClientsDetail();
    if (activePage === 'activities') return renderActivities();
    if (activePage === 'orders') return renderOrders();
    if (activePage === 'sales') return renderSales();
    if (activePage === 'inventory') return renderInventory();
    if (activePage === 'products') return renderProducts();
    if (activePage === 'reports') return renderReports();
    if (activePage === 'users') return renderUsers();

    return renderDashboard();
  };

  if (!user) {
    if (showLogin) {
      return <Login onLogin={setUser} onBack={() => setShowLogin(false)} />;
    }

    return (
      <main className="public-home">
        <section className="public-hero" style={{ backgroundImage: `url(${publicBackground})` }}>
          <div className="public-overlay">
            <div className="public-copy">
              <img className="public-logo" src={publicLogo} alt="Pacific Suppliers" />
              <p className="public-kicker">Distribucion de mariscos y pescados</p>
              <h1>Pacific Suppliers</h1>
              <p>
                Gestion comercial para clientes, productos, inventario, pedidos y actividades
                de seguimiento en una sola plataforma.
              </p>
              <button type="button" onClick={() => setShowLogin(true)}>
                Iniciar sesion
              </button>
            </div>
          </div>
        </section>

        <section className="public-info">
          <article>
            <span>01</span>
            <h2>Clientes y ventas</h2>
            <p>Consulta clientes, contacto comercial, ventas acumuladas y pedidos registrados.</p>
          </article>
          <article>
            <span>02</span>
            <h2>Pedidos e inventario</h2>
            <p>Da seguimiento a entregas, productos, existencias, lotes y alertas de stock.</p>
          </article>
          <article>
            <span>03</span>
            <h2>Usuarios y roles</h2>
            <p>Administra accesos y permisos para cada area operativa del sistema.</p>
          </article>
        </section>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <h2>Pacific Suppliers</h2>
          <p className="sidebar-user">
            {user.name} / {user.role}
          </p>

          <nav className="sidebar-nav" aria-label="Secciones principales">
            {visibleMenuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activePage === item.id ? 'nav-button active' : 'nav-button'}
                onClick={() => setActivePage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <button type="button" className="logout-button" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </aside>

      <main className="content">
        <header className="page-header">
          <div>
            <p>Panel administrativo</p>
            <h1>{selectedPage?.label || 'Dashboard'}</h1>
          </div>
        </header>

        {error && <p className="app-error">{error}</p>}

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
