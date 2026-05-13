import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/layout/Header';
import {
  Settings2,
  Image as ImageIcon,
  Palette,
  DollarSign,
  ShoppingCart,
  Printer,
  Disc,
  PlusCircle,
  FileText,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Monitor,
  Database,
  Search,
  Clock,
  Ruler,
  FolderOpen,
  CheckCircle2,
  HelpCircle,
  Bluetooth,
  Contact,
  PhoneCall,
  Crop,
  Layers,
  Layout,
  Upload,
  FolderSync,
  Loader2,
  CheckSquare,
  ClipboardList,
  UserCircle,
  Hash,
  Heart,
  XCircle,
  FileBadge,
  Maximize,
  Box,
  Cpu,
  Coins,
  Server,
  User,
  Mail,
  Phone,
  Forward,
  Play,
  Terminal,
  RotateCw,
  FlipHorizontal,
  Contrast,
  Wand2,
  Eye,
  FileCode,
  Trash2,
  Plus,
  Languages,
  Brush,
  Image,
  Copy,
  Globe,
  StickyNote,
  Percent,
  IndianRupee,
  Tag,
  FolderTree,
  Zap,
  RotateCcw,
  Eraser,
  Save,
  Wand,
  CreditCard,
  HardDrive,
  Activity,
  Briefcase
} from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const [activeCategory, setActiveCategory] = useState('Behavior');
  const [activeSubCategory, setActiveSubCategory] = useState('General');
  const [expandedCategories, setExpandedCategories] = useState(['Behavior', 'Image Editor', 'Appearance', 'Prices', 'Ordering Photos', 'Additional Services']);

  // Behavior > General State
  const [isLoggingEnabled, setIsLoggingEnabled] = useState(false);
  const [isFolderSelectionEnabled, setIsFolderSelectionEnabled] = useState(true);

  // Behavior > Bluetooth State
  const [isBluetoothEnabled, setIsBluetoothEnabled] = useState(false);

  // Behavior > Contact Info State
  const [contactSettings, setContactSettings] = useState({
    userSpecifiedOrderId: false,
    userNameSpecifiedOrderId: true,
    requireEmail: false,
    requirePhone: true,
    skipContactInfo: false
  });

  // Image Editor > General State
  const [editorSettings, setEditorSettings] = useState({
    enabled: true,
    rotation: true,
    flip: true,
    crop: true,
    colorCorrection: true,
    effects: true,
    redEyeRemoval: true
  });

  // Image Editor > Crop Formats State
  const [cropFormats, setCropFormats] = useState([
    { id: 1, name: '4x6', width: 4, height: 6 },
    { id: 2, name: '5x7', width: 7, height: 5 },
    { id: 3, name: '4x5.4', width: 5.4, height: 4 },
    { id: 4, name: '8x10', width: 10, height: 8 },
    { id: 11, name: '11x14', width: 14, height: 11 },
    { id: 12, name: '12x18', width: 18, height: 12 },
    { id: 16, name: '16x20', width: 20, height: 16 },
    { id: 44, name: '4x4', width: 4, height: 4 },
    { id: 66, name: '6x6', width: 6, height: 6 },
    { id: 88, name: '8x8', width: 8, height: 8 },
    { id: 68, name: '6x8', width: 8, height: 6 },
    { id: 121, name: 'Free', width: 0, height: 0 }
  ]);
  const [selectedFormatId, setSelectedFormatId] = useState(1);

  // Paper Formats State
  const [paperFormats, setPaperFormats] = useState([
    { id: 1, name: '4x6', width: 4, height: 6, dpi: 300 },
    { id: 2, name: '5x7', width: 5, height: 7, dpi: 300 },
    { id: 3, name: '4x5.4', width: 4, height: 5.4, dpi: 300 },
    { id: 4, name: '8x10', width: 8, height: 10, dpi: 300 },
    { id: 5, name: '11x14', width: 11, height: 14, dpi: 300 },
    { id: 6, name: '12x18', width: 12, height: 18, dpi: 300 },
    { id: 7, name: '16x20', width: 16, height: 20, dpi: 300 },
    { id: 8, name: '4x4', width: 4, height: 4, dpi: 300 },
    { id: 9, name: '6x6', width: 6, height: 6, dpi: 300 },
    { id: 10, name: '8x8', width: 8, height: 8, dpi: 300 },
    { id: 11, name: '6x8', width: 6, height: 8, dpi: 300 }
  ]);
  const [selectedPaperFormatId, setSelectedPaperFormatId] = useState(1);

  // Paper Types State
  const [paperTypes, setPaperTypes] = useState([
    { id: 1, name: 'Matte', description: 'Fingerprints are not easily left on paper. Colors are not so saturated as on glossy paper.' },
    { id: 2, name: 'Glossy', description: 'Glossy surface provides bright saturated colors but it\'s subject to fingerprints.' }
  ]);
  const [selectedPaperTypeId, setSelectedPaperTypeId] = useState(1);

  // Prices State
  const [pricingSettings, setPricingSettings] = useState({
    minimumPrice: 0.00,
    salesTax: 0.00,
    taxDescription: '',
    priceFile: 'C:\\Users\\rahul\\AppData\\Roaming\\Aurigma\\PhotoKiosk\\7.0\\Price.xml'
  });

  const priceSizes = [
    '4x6', '5x7', '4x5.4', '8x10', '11x14', '12x18', '16x20', '4x4', '6x6', '8x8', '6x8'
  ];

  const initialPriceMatrix = [
    { id: 1, from: 1, to: 5, price: 0.99 },
    { id: 2, from: 6, to: 10, price: 0.89 },
    { id: 3, from: 11, to: 20, price: 0.79 },
    { id: 4, from: 21, to: 30, price: 0.69 },
    { id: 5, from: 31, to: 50, price: 0.65 },
    { id: 6, from: 51, to: 100, price: 0.59 },
    { id: 7, from: 101, to: 150, price: 0.55 },
    { id: 8, from: 151, to: 200, price: 0.49 },
    { id: 9, from: 201, to: 300, price: 0.45 },
    { id: 10, from: 301, to: null, price: 0.35 }
  ];

  const priceTiers = priceSizes.flatMap(size => [
    `${size} Matte`,
    `${size} Glossy`
  ]);

  const [pricesData, setPricesData] = useState(
    priceTiers.reduce((acc, tier) => ({
      ...acc,
      [tier]: [...initialPriceMatrix]
    }), {})
  );

  const [selectedTierRowId, setSelectedTierRowId] = useState(1);

  // Ordering Photos State
  const [orderingSettings, setOrderingSettings] = useState({
    enabled: true,
    orderFolder: 'C:\\Users\\rahul\\AppData\\Roaming\\Aurigma\\PhotoKiosk\\7.0\\Orders',
    secondDropLocation: '',
    convertToJpeg: false,
    tempCleanup: false,
    transliteration: false,
    useDpof: true
  });

  const [arbitraryFormat, setArbitraryFormat] = useState({
    photoTemplate: '%KioskId%\\%Date%\\%CustomerName%\\%Format%_%PaperType%\\%PrintsQuantity%_%ImageNumber%.%Extension%',
    orderInfoTemplate: '%KioskId%\\%OrderId%_info.html',
    selectedTag: 'Image Number'
  });

  const [dpofSettings, setDpofSettings] = useState({
    photoTemplate: 'o-%ShortOrderId%-%MachineId%_%CustomerLastName%_%CustomerPhone%_%Format%_%PaperType%_%PrintsQuantity%_%ImageNumber%.%Extension%',
    orderInfoTemplate: 'info.html',
    selectedTag: 'Image Number',
    enableBackprint: true,
    backprintTemplate: '%ShortOrderId% %CustomerLastName% %FileName%',
    stagingFolderTemplate: 'q-%ShortOrderId%-%MachineId%_%CustomerLastName%_%CustomerPhone%_%Format%_%PaperType%_%PrintsQuantity%',
    channels: [
      { id: 1, paper: '5x7 Matte', channel: '005' },
      { id: 2, paper: '5x7 Glossy', channel: '' },
      { id: 3, paper: '4x5.4 Matte', channel: '32' },
      { id: 4, paper: '4x5.4 Glossy', channel: '' },
      { id: 5, paper: '8x10 Matte', channel: '006' }
    ]
  });

  const availableTags = [
    'Image Number',
    'Kiosk ID',
    'Order ID',
    'Short Order ID',
    'Customer Name',
    'Customer Last Name',
    'Customer Phone',
    'Date',
    'Time',
    'Format',
    'Paper Type',
    'Prints Quantity',
    'Machine ID',
    'File Name',
    'Extension'
  ];

  // Printing Photos State
  const [printingSettings, setPrintingSettings] = useState({
    enabled: true,
    requireConfirmation: true,
    paymentInstructions: 'Please proceed to the billing counter to pay for your order. Your order will be printed after payment confirmation.',
    mappings: priceTiers.map((tier, idx) => ({ id: idx + 1, paper: tier, printer: '' }))
  });

  const availablePrinters = [
    'None',
    'DNP DS40',
    'DNP DS-RX1',
    'Epson SureLab D700',
    'Fujifilm Frontier-S DX100',
    'Mitsubishi CP-D70DW',
    'HITI P525L'
  ];

  // Burning CD/DVD State
  const [burningSettings, setBurningSettings] = useState({
    enabled: true,
    discLabel: 'Photo_Kiosk',
    driveLetter: 'D',
    price: 10.00,
    requireConfirmation: true,
    paymentInstructions: 'Please, pay for the order and get back.'
  });

  const driveLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

  // Additional Services State
  const [additionalServices, setAdditionalServices] = useState([
    { id: 1, name: 'Handling charges', description: 'Standard order processing and fulfillment fees.', enabled: true }
  ]);
  const [selectedServiceId, setSelectedServiceId] = useState(1);

  const [handlingChargesState, setHandlingChargesState] = useState({
    name: 'Handling charges',
    description: '',
    price: 0.00,
    unit: '$',
    allowUserToChoose: false
  });

  const [handlingPriceTiers, setHandlingPriceTiers] = useState([
    { id: 1, from: 1, to: null, price: 5.00 }
  ]);
  const [selectedHandlingRowId, setSelectedHandlingRowId] = useState(1);

  // Receipt State
  const [receiptSettings, setReceiptSettings] = useState({
    enabled: true,
    printerName: 'OneNote (Desktop) - Protected',
    templatePath: 'C:\\Users\\rahul\\AppData\\Roaming\\Aurigma\\PhotoKiosk\\7.0\\ReceiptTemplate.xml',
    photosInReceipt: 20,
    storeName: 'Photo Kiosk',
    address1: '',
    address2: '',
    email: '',
    thankYouTimeout: 5000,
    customMachineIdEnabled: false,
    machineId: ''
  });

  // Kiosk Security State
  const [securitySettings, setSecuritySettings] = useState({
    enablePatternLock: false,
    exitPin: ''
  });

  // Appearance > Screens State
  const welcomeScreen = 'Welcome Screen';
  const otherScreens = [
    'Choose Upload Way Screen',
    'Select Folders Screen',
    'Uploading Photos Screen',
    'Progress Screen',
    'Select Screen',
    'Order Forming Screen',
    'Additional Services Screen',
    'Image Editor Screen',
    'Confirm Order Screen',
    'Contact Info Screen',
    'Order ID Screen',
    'CD/DVD Burning Screen',
    'Photo Printing Screen',
    'Thank You Screen',
    'Thank You Cancel Screen'
  ];

  const allScreens = [welcomeScreen, ...otherScreens];

  const [screenAssets, setScreenAssets] = useState(
    allScreens.reduce((acc, name) => ({
      ...acc,
      [name]: { header: '', background: '', banner: name === 'Welcome Screen' ? '' : undefined }
    }), {})
  );

  const [globalAssets, setGlobalAssets] = useState({ header: '', background: '' });

  const applyGlobalToAll = () => {
    setScreenAssets(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(key => {
        next[key] = {
          ...next[key],
          header: globalAssets.header || next[key].header,
          background: globalAssets.background || next[key].background
        };
      });
      return next;
    });
  };

  const handleScreenAssetChange = (screen, field, value) => {
    setScreenAssets(prev => ({
      ...prev,
      [screen]: { ...prev[screen], [field]: value }
    }));
  };

  const ImagePreview = ({ path }) => {
    const [hasError, setHasError] = useState(false);
    
    // Reset error state when path changes
    useEffect(() => {
      setHasError(false);
    }, [path]);

    if (!path) {
      return (
        <div className="image-preview-container">
          <div className="image-preview-placeholder">
            <ImageIcon size={24} />
            <span>No image selected</span>
          </div>
        </div>
      );
    }

    return (
      <div className="image-preview-container">
        {!hasError ? (
          <img 
            src={path} 
            alt="Preview" 
            onError={() => setHasError(true)} 
          />
        ) : (
          <div className="image-preview-placeholder">
            <HelpCircle size={24} />
            <span>Invalid image path</span>
          </div>
        )}
      </div>
    );
  };

  const fileInputRef = useRef(null);
  const [activeBrowseField, setActiveBrowseField] = useState(null);

  const triggerBrowse = (config) => {
    setActiveBrowseField(config);
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // Reset to allow same file selection
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file || !activeBrowseField) return;

    // For a web demo, we use the filename. In a real kiosk app, this would be the full path.
    const mockPath = `C:\\Users\\Admin\\Pictures\\${file.name}`;

    const { type, field, screen, setter } = activeBrowseField;

    if (type === 'screenAsset') {
      handleScreenAssetChange(screen, field, mockPath);
    } else if (type === 'globalAsset') {
      setGlobalAssets(prev => ({ ...prev, [field]: mockPath }));
    } else if (type === 'state') {
      setter(mockPath);
    } else if (type === 'objectState') {
      const { stateSetter, key } = activeBrowseField;
      stateSetter(prev => ({ ...prev, [key]: mockPath }));
    }
  };

  const categories = [
    {
      id: 'Behavior',
      name: 'Behavior',
      icon: <Settings2 size={18} />,
      subCategories: [
        { id: 'General', name: 'General', icon: <Monitor size={16} /> },
        { id: 'Bluetooth', name: 'Bluetooth', icon: <Bluetooth size={16} /> },
        { id: 'Contact Info', name: 'Contact Information', icon: <Contact size={16} /> },
        { id: 'Callbacks', name: 'Callbacks', icon: <PhoneCall size={16} /> }
      ]
    },
    {
      id: 'Image Editor',
      name: 'Image Editor',
      icon: <ImageIcon size={18} />,
      subCategories: [
        { id: 'General', name: 'General', icon: <Monitor size={16} /> },
        { id: 'Crop Formats', name: 'Crop Formats', icon: <Crop size={16} /> }
      ]
    },
    {
      id: 'Appearance',
      name: 'Appearance',
      icon: <Palette size={18} />,
      subCategories: [
        { id: 'General', name: 'General', icon: <Monitor size={16} /> },
        { id: 'Welcome Screen', name: 'Welcome Screen', icon: <Layout size={16} /> },
        { id: 'Screens', name: 'Other Screens', icon: <Layers size={16} /> }
      ]
    },
    { id: 'Paper Formats', name: 'Paper Formats', icon: <FileBadge size={18} /> },
    { id: 'Paper Types', name: 'Paper Types', icon: <Layers size={18} /> },
    {
      id: 'Prices',
      name: 'Prices',
      icon: <DollarSign size={18} />,
      subCategories: [
        { id: 'General', name: 'General', icon: <Monitor size={16} /> },
        ...priceTiers.map(tier => ({ id: tier, name: tier, icon: <Maximize size={16} /> }))
      ]
    },
    {
      id: 'Ordering Photos',
      name: 'Ordering Photos',
      icon: <ShoppingCart size={18} />,
      subCategories: [
        { id: 'General', name: 'General', icon: <Monitor size={16} /> },
        { id: 'Arbitrary Format', name: 'Arbitrary Format', icon: <Box size={16} /> },
        { id: 'DPOF', name: 'DPOF', icon: <FileText size={16} /> }
      ]
    },
    { id: 'Printing Photos', name: 'Printing Photos', icon: <Printer size={18} /> },
    { id: 'Burning CD/DVD', name: 'Burning CD/DVD', icon: <Disc size={18} /> },
    {
      id: 'Additional Services',
      name: 'Additional Services',
      icon: <PlusCircle size={18} />,
      subCategories: [
        { id: 'General', name: 'General', icon: <Monitor size={16} /> },
        { id: 'Handling charges', name: 'Handling charges', icon: <Coins size={16} /> }
      ]
    },
    { id: 'Receipt', name: 'Receipt', icon: <FileText size={18} /> },
    { id: 'Kiosk Security', name: 'Kiosk Security', icon: <ShieldCheck size={18} /> },
  ];

  const toggleCategory = (catId) => {
    setExpandedCategories(prev =>
      prev.includes(catId)
        ? prev.filter(id => id !== catId)
        : [...prev, catId]
    );
  };

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat.id);
    if (cat.subCategories) {
      toggleCategory(cat.id);
      if (activeCategory !== cat.id) {
        setActiveSubCategory(cat.subCategories[0].id);
      }
    } else {
      setActiveSubCategory(null);
    }
  };

  const handleContactSettingChange = (key) => {
    setContactSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleEditorSettingChange = (key) => {
    setEditorSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleOrderingSettingChange = (key, value) => {
    setOrderingSettings(prev => ({
      ...prev,
      [key]: typeof value === 'boolean' ? !prev[key] : value
    }));
  };

  const Switch = ({ checked, onChange, label, disabled = false, subItem = false }) => (
    <div className={`switch-item ${checked && !disabled ? 'active' : ''} ${disabled ? 'disabled-section' : ''} ${subItem ? 'sub-switch-item' : ''}`}>
      <label className="switch-label">
        <span className="label-text">{label}</span>
        <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
        <span className="switch-custom"></span>
      </label>
    </div>
  );

  const handleCropFormatUpdate = (id, field, value) => {
    setCropFormats(prev => prev.map(format =>
      format.id === id ? { ...format, [field]: value } : format
    ));
  };

  const addCropFormat = () => {
    const newId = Math.max(...cropFormats.map(f => f.id), 0) + 1;
    const newFormat = { id: newId, name: 'New Format', width: 0, height: 0 };
    setCropFormats([...cropFormats, newFormat]);
    setSelectedFormatId(newId);
  };

  const deleteCropFormatById = (id) => {
    if (cropFormats.length <= 1) return;
    const newFormats = cropFormats.filter(f => f.id !== id);
    setCropFormats(newFormats);
    if (selectedFormatId === id) {
      setSelectedFormatId(newFormats[0].id);
    }
  };

  const handlePaperFormatUpdate = (id, field, value) => {
    setPaperFormats(prev => prev.map(format =>
      format.id === id ? { ...format, [field]: value } : format
    ));
  };

  const addPaperFormat = () => {
    const newId = Math.max(...paperFormats.map(f => f.id), 0) + 1;
    const newFormat = { id: newId, name: 'New Paper Format', width: 0, height: 0, dpi: 300 };
    setPaperFormats([...paperFormats, newFormat]);
    setSelectedPaperFormatId(newId);
  };

  const deletePaperFormatById = (id) => {
    if (paperFormats.length <= 1) return;
    const newFormats = paperFormats.filter(f => f.id !== id);
    setPaperFormats(newFormats);
    if (selectedPaperFormatId === id) {
      setSelectedPaperFormatId(newFormats[0].id);
    }
  };

  const handlePaperTypeUpdate = (id, field, value) => {
    setPaperTypes(prev => prev.map(type =>
      type.id === id ? { ...type, [field]: value } : type
    ));
  };

  const addPaperType = () => {
    const newId = Math.max(...paperTypes.map(t => t.id), 0) + 1;
    const newType = { id: newId, name: 'New Paper Type', description: '' };
    setPaperTypes([...paperTypes, newType]);
    setSelectedPaperTypeId(newId);
  };

  const deletePaperTypeById = (id) => {
    if (paperTypes.length <= 1) return;
    const newTypes = paperTypes.filter(t => t.id !== id);
    setPaperTypes(newTypes);
    if (selectedPaperTypeId === id) {
      setSelectedPaperTypeId(newTypes[0].id);
    }
  };

  const handlePricingSettingChange = (field, value) => {
    setPricingSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePriceMatrixUpdate = (tier, id, field, value) => {
    setPricesData(prev => ({
      ...prev,
      [tier]: prev[tier].map(row =>
        row.id === id ? { ...row, [field]: value } : row
      )
    }));
  };

  const addPriceMatrixRow = (tier) => {
    const rows = pricesData[tier];
    const lastRow = rows[rows.length - 1];
    const newId = Math.max(...rows.map(r => r.id), 0) + 1;
    const newRow = {
      id: newId,
      from: lastRow ? (parseInt(lastRow.to) || 0) + 1 : 1,
      to: '',
      price: lastRow ? lastRow.price : 0.00
    };
    setPricesData(prev => ({
      ...prev,
      [tier]: [...prev[tier], newRow]
    }));
    setSelectedTierRowId(newId);
  };

  const deletePriceMatrixRowById = (tier, id) => {
    if (pricesData[tier].length <= 1) return;
    const newRows = pricesData[tier].filter(r => r.id !== id);
    setPricesData(prev => ({
      ...prev,
      [tier]: newRows
    }));
    if (selectedTierRowId === id) {
      setSelectedTierRowId(newRows[0].id);
    }
  };

  const handleArbitraryUpdate = (field, value) => {
    setArbitraryFormat(prev => ({ ...prev, [field]: value }));
  };

  const handleDpofUpdate = (field, value) => {
    setDpofSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleDpofChannelUpdate = (id, field, value) => {
    setDpofSettings(prev => ({
      ...prev,
      channels: prev.channels.map(c => c.id === id ? { ...c, [field]: value } : c)
    }));
  };

  const deleteDpofChannelById = (id) => {
    if (dpofSettings.channels.length <= 1) return;
    setDpofSettings(prev => ({
      ...prev,
      channels: prev.channels.filter(c => c.id !== id)
    }));
  };

  const handlePrintingUpdate = (field, value) => {
    setPrintingSettings(prev => ({ ...prev, [field]: value }));
  };

  const handlePrinterMappingUpdate = (id, value) => {
    setPrintingSettings(prev => ({
      ...prev,
      mappings: prev.mappings.map(m => m.id === id ? { ...m, printer: value } : m)
    }));
  };

  const handleBurningUpdate = (field, value) => {
    setBurningSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceUpdate = (id, field, value) => {
    setAdditionalServices(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const addService = () => {
    const newId = Math.max(...additionalServices.map(s => s.id), 0) + 1;
    const newService = { id: newId, name: 'New Service', description: '', enabled: true };
    setAdditionalServices([...additionalServices, newService]);
    setSelectedServiceId(newId);
  };

  const deleteServiceById = (id) => {
    if (additionalServices.length <= 1) return;
    const newServices = additionalServices.filter(s => s.id !== id);
    setAdditionalServices(newServices);
    if (selectedServiceId === id) {
      setSelectedServiceId(newServices[0].id);
    }
  };

  const handleHandlingUpdate = (field, value) => {
    setHandlingChargesState(prev => ({ ...prev, [field]: value }));
  };

  const handleHandlingPriceUpdate = (id, field, value) => {
    setHandlingPriceTiers(prev => prev.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  const handleReceiptUpdate = (field, value) => {
    setReceiptSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityUpdate = (field, value) => {
    setSecuritySettings(prev => ({ ...prev, [field]: value }));
  };

  const addHandlingRow = () => {
    const lastRow = handlingPriceTiers[handlingPriceTiers.length - 1];
    const newId = Math.max(...handlingPriceTiers.map(h => h.id), 0) + 1;
    const newRow = {
      id: newId,
      from: lastRow ? (parseInt(lastRow.to) || 0) + 1 : 1,
      to: '',
      price: 0.00
    };
    setHandlingPriceTiers([...handlingPriceTiers, newRow]);
    setSelectedHandlingRowId(newId);
  };

  const deleteHandlingRowById = (id) => {
    if (handlingPriceTiers.length <= 1) return;
    const newRows = handlingPriceTiers.filter(r => r.id !== id);
    setHandlingPriceTiers(newRows);
    if (selectedHandlingRowId === id) {
      setSelectedHandlingRowId(newRows[0].id);
    }
  };

  const renderGeneralBehavior = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Photo Kiosk ID:</label>
            <div className="input-with-icon">
              <Monitor size={16} className="input-icon" />
              <input type="text" placeholder="Enter Kiosk ID" className="form-control" />
            </div>
          </div>

          <div className="form-group">
            <label>Memory cache size (megabytes):</label>
            <div className="input-with-icon">
              <Database size={16} className="input-icon" />
              <input type="number" defaultValue="100" className="form-control" />
            </div>
          </div>

          <div className="form-group">
            <label>Search duration (milliseconds):</label>
            <div className="input-with-icon">
              <Search size={16} className="input-icon" />
              <input type="number" defaultValue="7000" className="form-control" />
            </div>
          </div>

          <div className="form-group">
            <label>Timeout (milliseconds):</label>
            <div className="input-with-icon">
              <Clock size={16} className="input-icon" />
              <input type="number" defaultValue="420000" className="form-control" />
            </div>
          </div>

          <div className="form-group">
            <label>Paper size units:</label>
            <div className="input-with-icon">
              <Ruler size={16} className="input-icon" />
              <select className="form-control">
                <option>Millimeters</option>
                <option>Inches</option>
              </select>
            </div>
          </div>
        </div>

        <div className="switch-group">
          <Switch
            checked={isLoggingEnabled}
            onChange={() => setIsLoggingEnabled(!isLoggingEnabled)}
            label="Enable event logging"
          />
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Search Paths</h3>
        <p className="section-description">Paths where Photo Kiosk searches photos:</p>

        <div className="path-input-group">
          <div className="input-with-icon" style={{ flex: 1 }}>
            <FolderOpen size={16} className="input-icon" />
            <input type="text" className="form-control" placeholder="C:\Photos;D:\Images" />
          </div>
          <button className="btn-secondary browse-btn" onClick={() => triggerBrowse({ type: 'state', setter: (v) => console.log('Selected folder:', v) })}>
            <FolderOpen size={16} />
            <span>Browse</span>
          </button>
        </div>

        <div className="info-box">
          <HelpCircle size={16} className="info-icon" />
          <p>Note: Both folders and drives (CD, DVD, card readers) are supported. Several paths can be specified separated by semi-colons (;). If this setting is not initialized, Photo Kiosk will search photos on all CD/DVD drives and removable media.</p>
        </div>

        <div className="switch-group">
          <Switch
            checked={isFolderSelectionEnabled}
            onChange={() => setIsFolderSelectionEnabled(!isFolderSelectionEnabled)}
            label="Enable folder selection"
          />
        </div>
      </div>
    </div>
  );

  const renderBluetoothBehavior = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="switch-group">
          <Switch
            checked={isBluetoothEnabled}
            onChange={() => setIsBluetoothEnabled(!isBluetoothEnabled)}
            label="Allow Photo Kiosk to process files received via Bluetooth"
          />
        </div>

        <div className={`form-grid mt-24 ${!isBluetoothEnabled ? 'disabled-section' : ''}`}>
          <div className="form-group full-width">
            <label>Host name:</label>
            <div className="input-with-icon">
              <Server size={16} className="input-icon" />
              <input
                type="text"
                defaultValue="Photo Kiosk"
                className="form-control"
                disabled={!isBluetoothEnabled}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Folder:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FolderOpen size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Select Bluetooth storage folder"
                  disabled={!isBluetoothEnabled}
                />
              </div>
              <button className="btn-secondary browse-btn" disabled={!isBluetoothEnabled}>
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>
        </div>

        <div className="info-box">
          <HelpCircle size={16} className="info-icon" />
          <p>Note: Photo Kiosk supports uploading photos via Bluetooth. You specify a folder, where Bluetooth device driver saves received files (Folder field); Photo Kiosk scans this folder and creates a list of images available to be ordered.</p>
        </div>
      </div>
    </div>
  );

  const renderContactInfoBehavior = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Configure what information is required from the customer during the ordering process:</p>

        <div className="switch-stack mt-24">
          <Switch
            checked={contactSettings.userSpecifiedOrderId}
            onChange={() => handleContactSettingChange('userSpecifiedOrderId')}
            label="Enable user-specified order IDs"
          />

          <Switch
            checked={contactSettings.userNameSpecifiedOrderId}
            onChange={() => handleContactSettingChange('userNameSpecifiedOrderId')}
            label="Enable user-name specified order IDs"
          />

          <Switch
            checked={contactSettings.requireEmail}
            onChange={() => handleContactSettingChange('requireEmail')}
            label="Require customer email"
          />

          <Switch
            checked={contactSettings.requirePhone}
            onChange={() => handleContactSettingChange('requirePhone')}
            label="Require customer phone"
          />

          <Switch
            checked={contactSettings.skipContactInfo}
            onChange={() => handleContactSettingChange('skipContactInfo')}
            label="Skip contact information"
          />
        </div>

        <div className="info-box mt-32">
          <UserCircle size={16} className="info-icon" />
          <p>Note: These settings determine which fields will be displayed and required on the Contact Information screen during the kiosk checkout flow.</p>
        </div>
      </div>
    </div>
  );

  const renderCallbacksBehavior = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Specify external applications or scripts to be executed during the order lifecycle:</p>

        <div className="form-grid mt-24">
          <div className="form-group full-width">
            <label>Path to an application executable which is run after a user starts an order:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <Play size={16} className="input-icon" />
                <input type="text" className="form-control" placeholder="C:\Path\To\App.exe" />
              </div>
              <button className="btn-secondary browse-btn">
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Path to an application executable which is run after a user completes an order:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <CheckCircle2 size={16} className="input-icon" />
                <input type="text" className="form-control" placeholder="C:\Path\To\App.exe" />
              </div>
              <button className="btn-secondary browse-btn">
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Path to an application executable which is run after a user cancels an order:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <XCircle size={16} className="input-icon" />
                <input type="text" className="form-control" placeholder="C:\Path\To\App.exe" />
              </div>
              <button className="btn-secondary browse-btn">
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>
        </div>

        <div className="info-box">
          <Terminal size={16} className="info-icon" />
          <p>Note: If the application requires parameters passed via command line, path to a file should be enclosed in double quotes (e.g. "C:\Temp\Callback.exe" -arg). If no value specified no application is launched on this event.</p>
        </div>
      </div>
    </div>
  );

  const renderImageEditorGeneral = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Configure the built-in image editing tools available to customers:</p>

        <div className="switch-stack mt-24">
          <Switch
            checked={editorSettings.enabled}
            onChange={() => handleEditorSettingChange('enabled')}
            label="Enable Image Editor"
          />

          <div className={`sub-switch-group ${!editorSettings.enabled ? 'disabled-section' : ''}`}>
            <Switch
              checked={editorSettings.rotation}
              onChange={() => handleEditorSettingChange('rotation')}
              label="Enable rotation"
              disabled={!editorSettings.enabled}
              subItem
            />
            <Switch
              checked={editorSettings.flip}
              onChange={() => handleEditorSettingChange('flip')}
              label="Enable flip"
              disabled={!editorSettings.enabled}
              subItem
            />
            <Switch
              checked={editorSettings.crop}
              onChange={() => handleEditorSettingChange('crop')}
              label="Enable crop"
              disabled={!editorSettings.enabled}
              subItem
            />
            <Switch
              checked={editorSettings.colorCorrection}
              onChange={() => handleEditorSettingChange('colorCorrection')}
              label="Enable color correction"
              disabled={!editorSettings.enabled}
              subItem
            />
            <Switch
              checked={editorSettings.effects}
              onChange={() => handleEditorSettingChange('effects')}
              label="Enable effects"
              disabled={!editorSettings.enabled}
              subItem
            />
            <Switch
              checked={editorSettings.redEyeRemoval}
              onChange={() => handleEditorSettingChange('redEyeRemoval')}
              label="Enable red-eye removal"
              disabled={!editorSettings.enabled}
              subItem
            />
          </div>
        </div>

        <div className="form-group full-width mt-32">
          <label>Crop formats file:</label>
          <div className="path-input-group">
            <div className="input-with-icon" style={{ flex: 1 }}>
              <FileCode size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                defaultValue="C:\Users\rahul\AppData\Roaming\Aurigma\PhotoKiosk\7.0\Crop.xml"
                disabled={!editorSettings.enabled || !editorSettings.crop}
              />
            </div>
            <button className="btn-secondary browse-btn" disabled={!editorSettings.enabled || !editorSettings.crop} onClick={() => triggerBrowse({ type: 'state', setter: (v) => console.log('Crop file:', v) })}>
              <FolderOpen size={16} />
              <span>Browse</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCropFormats = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Define the available aspect ratios and dimensions for the crop tool. Double-click a cell to edit:</p>

        <div className="settings-table-container mt-24">
          <table className="settings-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th>Name</th>
                <th>Width (mm)</th>
                <th>Height (mm)</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cropFormats.map((format) => (
                <tr
                  key={format.id}
                  className={selectedFormatId === format.id ? 'selected' : ''}
                  onClick={() => setSelectedFormatId(format.id)}
                >
                  <td style={{ textAlign: 'center' }}>
                    {selectedFormatId === format.id && <ChevronRight size={14} className="text-brand" />}
                  </td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={format.name}
                      onChange={(e) => handleCropFormatUpdate(format.id, 'name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="table-input"
                      value={format.width}
                      onChange={(e) => handleCropFormatUpdate(format.id, 'width', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="table-input"
                      value={format.height}
                      onChange={(e) => handleCropFormatUpdate(format.id, 'height', e.target.value)}
                    />
                  </td>
                  <td>
                    <button
                      className="action-icon-btn text-error"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCropFormatById(format.id);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-actions mt-16">
          <button className="btn-secondary btn-sm" onClick={addCropFormat}>
            <Plus size={14} />
            <span>Add Format</span>
          </button>
        </div>

        <div className="info-box">
          <HelpCircle size={16} className="info-icon" />
          <p>Note: Set width and height to 0 to define a "Free" format where users can manually adjust the crop area without fixed aspect ratio constraints.</p>
        </div>
      </div>
    </div>
  );

  const renderAppearanceGeneral = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Manage the visual theme and language resources for the kiosk interface:</p>

        <div className="form-grid mt-24">
          <div className="form-group full-width">
            <label>Photo Kiosk theme:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <Brush size={16} className="input-icon" />
                <input type="text" className="form-control" placeholder="Select theme file or directory" />
              </div>
              <button className="btn-secondary browse-btn" onClick={() => triggerBrowse({ type: 'state', setter: (v) => console.log('Theme selected:', v) })}>
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Localization file:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <Languages size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  defaultValue="C:\Users\rahul\AppData\Roaming\Aurigma\PhotoKiosk\7.0\Resources.xml"
                />
              </div>
              <button className="btn-secondary browse-btn" onClick={() => triggerBrowse({ type: 'state', setter: (v) => console.log('Resources selected:', v) })}>
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>
        </div>

        <div className="info-box mt-32">
          <Palette size={16} className="info-icon" />
          <p>Note: Themes control the overall look and feel (colors, fonts, backgrounds), while localization files contain all the text strings displayed to the user in their preferred language.</p>
        </div>
      </div>
    </div>
  );

  const renderAppearanceWelcomeScreen = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Customize the assets specifically for the initial welcome screen:</p>

        <div className="form-grid mt-24">
          <div className="form-group full-width">
            <label>Header image:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <ImageIcon size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={screenAssets[welcomeScreen].header}
                  onChange={(e) => handleScreenAssetChange(welcomeScreen, 'header', e.target.value)}
                />
              </div>
              <button 
                className="btn-secondary browse-btn"
                onClick={() => triggerBrowse({ type: 'screenAsset', screen: welcomeScreen, field: 'header' })}
              >
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
            <ImagePreview path={screenAssets[welcomeScreen].header} />
          </div>

          <div className="form-group full-width">
            <label>Background image:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <ImageIcon size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={screenAssets[welcomeScreen].background}
                  onChange={(e) => handleScreenAssetChange(welcomeScreen, 'background', e.target.value)}
                />
              </div>
              <button 
                className="btn-secondary browse-btn"
                onClick={() => triggerBrowse({ type: 'screenAsset', screen: welcomeScreen, field: 'background' })}
              >
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
            <ImagePreview path={screenAssets[welcomeScreen].background} />
          </div>

          <div className="form-group full-width">
            <label>Main banner image:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <ImageIcon size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={screenAssets[welcomeScreen].banner}
                  onChange={(e) => handleScreenAssetChange(welcomeScreen, 'banner', e.target.value)}
                />
              </div>
              <button 
                className="btn-secondary browse-btn"
                onClick={() => triggerBrowse({ type: 'screenAsset', screen: welcomeScreen, field: 'banner' })}
              >
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
            <ImagePreview path={screenAssets[welcomeScreen].banner} />
          </div>
        </div>

        <div className="info-box mt-32">
          <Image size={16} className="info-icon" />
          <p>Note: The Welcome Screen is the first point of contact for your customers. High-quality imagery here is essential for a premium brand impression.</p>
        </div>
      </div>
    </div>
  );

  const renderAppearanceScreens = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="master-settings-card">
          <div className="master-header">
            <Globe size={18} className="text-brand" />
            <h3>Global Screen Assets</h3>
          </div>
          <p className="section-description">Quickly apply images to all screens below (Welcome Screen included):</p>

          <div className="form-grid mt-16">
            <div className="form-group">
              <label>Global Header:</label>
              <div className="path-input-group">
                <div className="input-with-icon" style={{ flex: 1 }}>
                  <ImageIcon size={16} className="input-icon" />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Shared header image"
                    value={globalAssets.header}
                    onChange={(e) => setGlobalAssets(prev => ({ ...prev, header: e.target.value }))}
                  />
                </div>
                <button 
                  className="btn-secondary browse-btn"
                  onClick={() => triggerBrowse({ type: 'globalAsset', field: 'header' })}
                >
                  <FolderOpen size={16} />
                  <span>Browse</span>
                </button>
              </div>
              <ImagePreview path={globalAssets.header} />
            </div>
            <div className="form-group">
              <label>Global Background:</label>
              <div className="path-input-group">
                <div className="input-with-icon" style={{ flex: 1 }}>
                  <ImageIcon size={16} className="input-icon" />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Shared background image"
                    value={globalAssets.background}
                    onChange={(e) => setGlobalAssets(prev => ({ ...prev, background: e.target.value }))}
                  />
                </div>
                <button 
                  className="btn-secondary browse-btn"
                  onClick={() => triggerBrowse({ type: 'globalAsset', field: 'background' })}
                >
                  <FolderOpen size={16} />
                  <span>Browse</span>
                </button>
              </div>
              <ImagePreview path={globalAssets.background} />
            </div>
          </div>
          <button className="btn-secondary mt-32" onClick={applyGlobalToAll} style={{ width: '100%', height: '48px', fontWeight: '600' }}>
            <Copy size={16} />
            <span>Apply to All Screens</span>
          </button>
        </div>

        <div className="screens-list mt-32">
          {otherScreens.map((screen) => (
            <div key={screen} className="screen-config-card">
              <div className="screen-card-header">
                <Layout size={16} className="text-gray-400" />
                <h4>{screen}</h4>
              </div>
              <div className="form-grid mt-16">
                <div className="form-group">
                  <label>Header image:</label>
                  <div className="path-input-group">
                    <div className="input-with-icon" style={{ flex: 1 }}>
                      <ImageIcon size={14} className="input-icon" />
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={screenAssets[screen].header}
                        onChange={(e) => handleScreenAssetChange(screen, 'header', e.target.value)}
                      />
                    </div>
                    <button 
                      className="btn-secondary browse-btn-sm"
                      onClick={() => triggerBrowse({ type: 'screenAsset', screen, field: 'header' })}
                    >
                      <FolderOpen size={14} />
                      <span>Browse</span>
                    </button>
                  </div>
                  <ImagePreview path={screenAssets[screen].header} />
                </div>
                <div className="form-group">
                  <label>Background image:</label>
                  <div className="path-input-group">
                    <div className="input-with-icon" style={{ flex: 1 }}>
                      <ImageIcon size={14} className="input-icon" />
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={screenAssets[screen].background}
                        onChange={(e) => handleScreenAssetChange(screen, 'background', e.target.value)}
                      />
                    </div>
                    <button 
                      className="btn-secondary browse-btn-sm"
                      onClick={() => triggerBrowse({ type: 'screenAsset', screen, field: 'background' })}
                    >
                      <FolderOpen size={14} />
                      <span>Browse</span>
                    </button>
                  </div>
                  <ImagePreview path={screenAssets[screen].background} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPaperFormats = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Define the physical paper dimensions and resolution targets for output printing. Edit cells directly:</p>

        <div className="settings-table-container mt-24">
          <table className="settings-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th>Name</th>
                <th>Width (mm)</th>
                <th>Height (mm)</th>
                <th>DPI</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paperFormats.map((format) => (
                <tr
                  key={format.id}
                  className={selectedPaperFormatId === format.id ? 'selected' : ''}
                  onClick={() => setSelectedPaperFormatId(format.id)}
                >
                  <td style={{ textAlign: 'center' }}>
                    {selectedPaperFormatId === format.id && <ChevronRight size={14} className="text-brand" />}
                  </td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={format.name}
                      onChange={(e) => handlePaperFormatUpdate(format.id, 'name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="table-input"
                      value={format.width}
                      onChange={(e) => handlePaperFormatUpdate(format.id, 'width', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="table-input"
                      value={format.height}
                      onChange={(e) => handlePaperFormatUpdate(format.id, 'height', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="table-input"
                      value={format.dpi}
                      onChange={(e) => handlePaperFormatUpdate(format.id, 'dpi', e.target.value)}
                    />
                  </td>
                  <td>
                    <button
                      className="action-icon-btn text-error"
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePaperFormatById(format.id);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-actions mt-16">
          <button className="btn-secondary btn-sm" onClick={addPaperFormat}>
            <Plus size={14} />
            <span>Add Format</span>
          </button>
        </div>

        <div className="info-box mt-32">
          <Printer size={16} className="info-icon" />
          <p>Note: DPI (Dots Per Inch) determines the printing resolution. 300 DPI is standard for high-quality photographic prints. Ensure dimensions match the physical paper loaded in the printer.</p>
        </div>
      </div>
    </div>
  );

  const renderPaperTypes = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Manage the different paper finishes available for selection. Edit Name and Description directly:</p>

        <div className="settings-table-container mt-24">
          <table className="settings-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th style={{ width: '200px' }}>Name</th>
                <th>Description</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paperTypes.map((type) => (
                <tr
                  key={type.id}
                  className={selectedPaperTypeId === type.id ? 'selected' : ''}
                  onClick={() => setSelectedPaperTypeId(type.id)}
                >
                  <td style={{ textAlign: 'center' }}>
                    {selectedPaperTypeId === type.id && <ChevronRight size={14} className="text-brand" />}
                  </td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={type.name}
                      onChange={(e) => handlePaperTypeUpdate(type.id, 'name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={type.description}
                      onChange={(e) => handlePaperTypeUpdate(type.id, 'description', e.target.value)}
                      placeholder="Enter finish description..."
                    />
                  </td>
                  <td>
                    <button
                      className="action-icon-btn text-error"
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePaperTypeById(type.id);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-actions mt-16">
          <button className="btn-secondary btn-sm" onClick={addPaperType}>
            <Plus size={14} />
            <span>Add Type</span>
          </button>
        </div>

        <div className="info-box mt-32">
          <StickyNote size={16} className="info-icon" />
          <p>Note: Paper types define the surface finish (e.g., Matte, Glossy, Metallic). Descriptions provided here will be shown to the customer during the selection process to help them choose the best finish for their photos.</p>
        </div>
      </div>
    </div>
  );

  const renderPricesGeneral = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Configure the global pricing logic and taxation settings for all kiosk transactions:</p>

        <div className="form-grid mt-24">
          <div className="form-group">
            <label>Minimum price ($):</label>
            <div className="input-with-icon">
              <DollarSign size={16} className="input-icon" />
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={pricingSettings.minimumPrice}
                onChange={(e) => handlePricingSettingChange('minimumPrice', parseFloat(e.target.value))}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Sales tax (%):</label>
            <div className="input-with-icon">
              <Percent size={16} className="input-icon" />
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={pricingSettings.salesTax}
                onChange={(e) => handlePricingSettingChange('salesTax', parseFloat(e.target.value))}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Sales tax description:</label>
            <div className="input-with-icon">
              <FileText size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                placeholder="e.g. VAT, GST, Sales Tax"
                value={pricingSettings.taxDescription}
                onChange={(e) => handlePricingSettingChange('taxDescription', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Price file:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FileCode size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={pricingSettings.priceFile}
                  onChange={(e) => handlePricingSettingChange('priceFile', e.target.value)}
                />
              </div>
              <button className="btn-secondary browse-btn" onClick={() => triggerBrowse({ type: 'objectState', stateSetter: setPricingSettings, key: 'priceFile' })}>
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>
        </div>

        <div className="info-box mt-32">
          <DollarSign size={16} className="info-icon" />
          <p>Note: The minimum price is the lowest possible total for any order. Sales tax is applied to the final subtotal. The Price file stores all individual item costs defined in the sub-menus.</p>
        </div>
      </div>
    </div>
  );

  const renderPriceTier = (tier) => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="form-grid mb-32">
          <div className="form-group full-width">
            <label>Tier Name:</label>
            <div className="input-with-icon">
              <Tag size={16} className="input-icon" />
              <input type="text" className="form-control" value={tier} disabled />
            </div>
          </div>
        </div>

        <div className="price-matrix-card">
          <div className="master-header mb-16">
            <Maximize size={18} className="text-brand" />
            <h3>Volume Discounts</h3>
          </div>

          <div className="settings-table-container">
            <table className="settings-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}></th>
                  <th>From</th>
                  <th>To</th>
                  <th>Price ($)</th>
                  <th style={{ width: '80px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pricesData[tier].map((row) => (
                  <tr
                    key={row.id}
                    className={selectedTierRowId === row.id ? 'selected' : ''}
                    onClick={() => setSelectedTierRowId(row.id)}
                  >
                    <td style={{ textAlign: 'center' }}>
                      {selectedTierRowId === row.id && <ChevronRight size={14} className="text-brand" />}
                    </td>
                    <td>
                      <input
                        type="number"
                        className="table-input"
                        value={row.from}
                        onChange={(e) => handlePriceMatrixUpdate(tier, row.id, 'from', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="table-input"
                        value={row.to === null ? '-' : row.to}
                        onChange={(e) => handlePriceMatrixUpdate(tier, row.id, 'to', e.target.value === '-' ? null : e.target.value)}
                        placeholder="Unlimited"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        className="table-input"
                        value={row.price}
                        onChange={(e) => handlePriceMatrixUpdate(tier, row.id, 'price', e.target.value)}
                      />
                    </td>
                    <td>
                      <button
                        className="action-icon-btn text-error"
                        onClick={(e) => {
                          e.stopPropagation();
                          deletePriceMatrixRowById(tier, row.id);
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-actions mt-16">
            <button className="btn-secondary btn-sm" onClick={() => addPriceMatrixRow(tier)}>
              <Plus size={14} />
              <span>Add Range</span>
            </button>
          </div>
        </div>

        <div className="info-box mt-32">
          <HelpCircle size={16} className="info-icon" />
          <p>Note: Configure volume discounts by defining item count ranges. Use '-' or leave 'To' empty for the final price bracket (unlimited quantity). Prices are per-unit for that specific quantity range.</p>
        </div>
      </div>
    </div>
  );

  const renderOrderingPhotosGeneral = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Manage how customer orders are stored and processed on the system:</p>

        <div className="switch-group mb-24">
          <Switch
            checked={orderingSettings.enabled}
            onChange={() => handleOrderingSettingChange('enabled')}
            label="Enable ordering"
          />
        </div>

        <div className={`form-grid mt-24 ${!orderingSettings.enabled ? 'disabled-section' : ''}`}>
          <div className="form-group full-width">
            <label>Folder to store orders:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FolderTree size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={orderingSettings.orderFolder}
                  onChange={(e) => handleOrderingSettingChange('orderFolder', e.target.value)}
                  disabled={!orderingSettings.enabled}
                />
              </div>
              <button 
                className="btn-secondary browse-btn" 
                disabled={!orderingSettings.enabled}
                onClick={() => triggerBrowse({ type: 'objectState', stateSetter: setOrderingSettings, key: 'orderFolder' })}
              >
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Second drop location (optional):</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FolderSync size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={orderingSettings.secondDropLocation}
                  onChange={(e) => handleOrderingSettingChange('secondDropLocation', e.target.value)}
                  placeholder="Redundant storage path..."
                  disabled={!orderingSettings.enabled}
                />
              </div>
              <button 
                className="btn-secondary browse-btn" 
                disabled={!orderingSettings.enabled}
                onClick={() => triggerBrowse({ type: 'objectState', stateSetter: setOrderingSettings, key: 'secondDropLocation' })}
              >
                <FolderOpen size={16} />
                <span>Browse</span>
              </button>
            </div>
          </div>
        </div>

        <div className={`switch-stack mt-32 ${!orderingSettings.enabled ? 'disabled-section' : ''}`}>
          <Switch
            checked={orderingSettings.convertToJpeg}
            onChange={() => handleOrderingSettingChange('convertToJpeg')}
            label="Convert photos to JPEG"
            disabled={!orderingSettings.enabled}
          />

          <Switch
            checked={orderingSettings.tempCleanup}
            onChange={() => handleOrderingSettingChange('tempCleanup')}
            label="Enable temporary storage cleanup"
            disabled={!orderingSettings.enabled}
          />

          <div className="info-box" style={{ margin: '8px 0', borderLeftColor: '#F59E0B', backgroundColor: '#FFFBEB' }}>
            <HelpCircle size={16} className="info-icon" style={{ color: '#F59E0B' }} />
            <p style={{ color: '#92400E' }}>Note: If you disabled automatic temporary storage cleanup, you should regularly clean the storage manually. Otherwise, you can run out of free disk space.</p>
          </div>

          <Switch
            checked={orderingSettings.transliteration}
            onChange={() => handleOrderingSettingChange('transliteration')}
            label="Enable transliteration"
            disabled={!orderingSettings.enabled}
          />

          <Switch
            checked={orderingSettings.useDpof}
            onChange={() => handleOrderingSettingChange('useDpof')}
            label="Use DPOF"
            disabled={!orderingSettings.enabled}
          />
        </div>
      </div>
    </div>
  );

  const renderArbitraryFormat = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Define custom naming patterns for photo files and order information metadata using dynamic tags:</p>

        <div className="form-grid mt-24">
          <div className="form-group full-width">
            <label>Photo template:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <ImageIcon size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={arbitraryFormat.photoTemplate}
                  onChange={(e) => handleArbitraryUpdate('photoTemplate', e.target.value)}
                />
              </div>
              <button className="btn-secondary browse-btn-sm" onClick={() => handleArbitraryUpdate('photoTemplate', '')}>Clear</button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Order info template:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FileCode size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={arbitraryFormat.orderInfoTemplate}
                  onChange={(e) => handleArbitraryUpdate('orderInfoTemplate', e.target.value)}
                />
              </div>
              <button className="btn-secondary browse-btn-sm" onClick={() => handleArbitraryUpdate('orderInfoTemplate', '')}>Clear</button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Tags:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <Hash size={16} className="input-icon" />
                <select
                  className="form-control"
                  value={arbitraryFormat.selectedTag}
                  onChange={(e) => handleArbitraryUpdate('selectedTag', e.target.value)}
                >
                  {availableTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                </select>
              </div>
              <button className="btn-secondary browse-btn">
                <Plus size={16} />
                <span>Insert</span>
              </button>
            </div>
          </div>
        </div>

        <div className="info-box mt-32">
          <Wand2 size={16} className="info-icon" />
          <p>Note: Templates support dynamic placeholders like %OrderId%, %Date%, and %PrintsQuantity%. Use the "Insert" button to append tags to your templates for automated file organization.</p>
        </div>
      </div>
    </div>
  );

  const renderDpof = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Configure Digital Print Order Format (DPOF) standards for integration with laboratory minilabs:</p>

        <div className="form-grid mt-24">
          <div className="form-group full-width">
            <label>Photo template:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <ImageIcon size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={dpofSettings.photoTemplate}
                  onChange={(e) => handleDpofUpdate('photoTemplate', e.target.value)}
                />
              </div>
              <button className="btn-secondary browse-btn-sm" onClick={() => handleDpofUpdate('photoTemplate', '')}>Clear</button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Order info template:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FileCode size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={dpofSettings.orderInfoTemplate}
                  onChange={(e) => handleDpofUpdate('orderInfoTemplate', e.target.value)}
                />
              </div>
              <button className="btn-secondary browse-btn-sm" onClick={() => handleDpofUpdate('orderInfoTemplate', '')}>Clear</button>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Tags:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <Hash size={16} className="input-icon" />
                <select
                  className="form-control"
                  value={dpofSettings.selectedTag}
                  onChange={(e) => handleDpofUpdate('selectedTag', e.target.value)}
                >
                  {availableTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                </select>
              </div>
              <button className="btn-secondary browse-btn">
                <Plus size={16} />
                <span>Insert</span>
              </button>
            </div>
          </div>
        </div>

        <div className="settings-table-container mt-32">
          <table className="settings-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th>Paper</th>
                <th>Channel</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {dpofSettings.channels.map((chan) => (
                <tr key={chan.id}>
                  <td style={{ textAlign: 'center' }}>
                    <Layers size={14} className="text-gray-400" />
                  </td>
                  <td>{chan.paper}</td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={chan.channel}
                      onChange={(e) => handleDpofChannelUpdate(chan.id, 'channel', e.target.value)}
                      placeholder="Enter channel ID..."
                    />
                  </td>
                  <td>
                    <button
                      className="action-icon-btn text-error"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteDpofChannelById(chan.id);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="switch-stack mt-32">
          <Switch
            checked={dpofSettings.enableBackprint}
            onChange={() => handleDpofUpdate('enableBackprint', !dpofSettings.enableBackprint)}
            label="Enable backprint on photos"
          />

          <div className={`form-grid mt-16 ${!dpofSettings.enableBackprint ? 'disabled-section' : ''}`}>
            <div className="form-group full-width">
              <label>Backprint template:</label>
              <div className="path-input-group">
                <div className="input-with-icon" style={{ flex: 1 }}>
                  <StickyNote size={16} className="input-icon" />
                  <input
                    type="text"
                    className="form-control"
                    value={dpofSettings.backprintTemplate}
                    onChange={(e) => handleDpofUpdate('backprintTemplate', e.target.value)}
                    disabled={!dpofSettings.enableBackprint}
                  />
                </div>
                <button className="btn-secondary browse-btn-sm" onClick={() => handleDpofUpdate('backprintTemplate', '%ShortOrderId% %CustomerLastName% %FileName%')} disabled={!dpofSettings.enableBackprint}>Default</button>
              </div>
            </div>

            <div className="form-group full-width">
              <label>Staging folder template:</label>
              <div className="path-input-group">
                <div className="input-with-icon" style={{ flex: 1 }}>
                  <FolderSync size={16} className="input-icon" />
                  <input
                    type="text"
                    className="form-control"
                    value={dpofSettings.stagingFolderTemplate}
                    onChange={(e) => handleDpofUpdate('stagingFolderTemplate', e.target.value)}
                    disabled={!dpofSettings.enableBackprint}
                  />
                </div>
                <button className="btn-secondary browse-btn-sm" onClick={() => handleDpofUpdate('stagingFolderTemplate', 'q-%ShortOrderId%-%MachineId%_%CustomerLastName%_%CustomerPhone%_%Format%_%PaperType%_%PrintsQuantity%')} disabled={!dpofSettings.enableBackprint}>Default</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrintingPhotos = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Configure the physical printing targets and payment requirements for photographic output:</p>

        <div className="switch-group mb-24">
          <Switch
            checked={printingSettings.enabled}
            onChange={() => handlePrintingUpdate('enabled', !printingSettings.enabled)}
            label="Enable printing"
          />
        </div>

        <div className={`settings-table-container mt-24 ${!printingSettings.enabled ? 'disabled-section' : ''}`}>
          <table className="settings-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th>Paper</th>
                <th>Printer</th>
              </tr>
            </thead>
            <tbody>
              {printingSettings.mappings.map((map) => (
                <tr key={map.id}>
                  <td style={{ textAlign: 'center' }}>
                    <Printer size={14} className="text-gray-400" />
                  </td>
                  <td>{map.paper}</td>
                  <td>
                    <select
                      className="table-input"
                      value={map.printer}
                      onChange={(e) => handlePrinterMappingUpdate(map.id, e.target.value)}
                      disabled={!printingSettings.enabled}
                    >
                      {availablePrinters.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`switch-stack mt-32 ${!printingSettings.enabled ? 'disabled-section' : ''}`}>
          <Switch
            checked={printingSettings.requireConfirmation}
            onChange={() => handlePrintingUpdate('requireConfirmation', !printingSettings.requireConfirmation)}
            label="Require confirmation"
            disabled={!printingSettings.enabled}
          />

          <div className={`form-group full-width mt-16 ${!printingSettings.requireConfirmation || !printingSettings.enabled ? 'disabled-section' : ''}`}>
            <label>Payment instructions:</label>
            <div className="input-with-icon align-start">
              <CreditCard size={16} className="input-icon" />
              <textarea
                className="form-control"
                style={{ height: '100px', padding: '12px 16px 12px 48px' }}
                value={printingSettings.paymentInstructions}
                onChange={(e) => handlePrintingUpdate('paymentInstructions', e.target.value)}
                disabled={!printingSettings.requireConfirmation || !printingSettings.enabled}
              />
            </div>
          </div>
        </div>

        <div className="info-box mt-32">
          <Zap size={16} className="info-icon" />
          <p>Note: Mappings define which physical printer handles specific paper sizes and types. Payment instructions are displayed to the customer if confirmation is required before printing begins.</p>
        </div>
      </div>
    </div>
  );

  const renderBurningCdDvd = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Manage the configuration for automated CD and DVD media production:</p>

        <div className="switch-group mb-24">
          <Switch
            checked={burningSettings.enabled}
            onChange={() => handleBurningUpdate('enabled', !burningSettings.enabled)}
            label="Enable burning"
          />
        </div>

        <div className={`form-grid mt-24 ${!burningSettings.enabled ? 'disabled-section' : ''}`}>
          <div className="form-group">
            <label>Disc label:</label>
            <div className="input-with-icon">
              <Tag size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                value={burningSettings.discLabel}
                onChange={(e) => handleBurningUpdate('discLabel', e.target.value)}
                disabled={!burningSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Drive letter:</label>
            <div className="input-with-icon">
              <HardDrive size={16} className="input-icon" />
              <select
                className="form-control"
                value={burningSettings.driveLetter}
                onChange={(e) => handleBurningUpdate('driveLetter', e.target.value)}
                disabled={!burningSettings.enabled}
              >
                {driveLetters.map(letter => <option key={letter} value={letter}>{letter}:\</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Price ($):</label>
            <div className="input-with-icon">
              <DollarSign size={16} className="input-icon" />
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={burningSettings.price}
                onChange={(e) => handleBurningUpdate('price', parseFloat(e.target.value))}
                disabled={!burningSettings.enabled}
              />
            </div>
          </div>
        </div>

        <div className={`switch-stack mt-32 ${!burningSettings.enabled ? 'disabled-section' : ''}`}>
          <Switch
            checked={burningSettings.requireConfirmation}
            onChange={() => handleBurningUpdate('requireConfirmation', !burningSettings.requireConfirmation)}
            label="Require confirmation"
            disabled={!burningSettings.enabled}
          />

          <div className={`form-group full-width mt-16 ${!burningSettings.requireConfirmation || !burningSettings.enabled ? 'disabled-section' : ''}`}>
            <label>Payment instructions:</label>
            <div className="input-with-icon align-start">
              <CreditCard size={16} className="input-icon" />
              <textarea
                className="form-control"
                style={{ height: '80px', padding: '12px 16px 12px 48px' }}
                value={burningSettings.paymentInstructions}
                onChange={(e) => handleBurningUpdate('paymentInstructions', e.target.value)}
                disabled={!burningSettings.requireConfirmation || !burningSettings.enabled}
              />
            </div>
          </div>
        </div>

        <div className="info-box mt-32">
          <Disc size={16} className="info-icon" />
          <p>Note: Ensure the specified drive letter corresponds to a physical CD/DVD writer installed on the kiosk. Disc labels are applied to the media metadata during the burning process.</p>
        </div>
      </div>
    </div>
  );

  const renderAdditionalServicesGeneral = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <p className="section-description">Manage and define supplementary kiosk services beyond standard photo printing:</p>

        <div className="settings-table-container mt-24">
          <table className="settings-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th style={{ width: '200px' }}>Service name</th>
                <th>Description</th>
                <th style={{ width: '80px' }}>Enabled</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {additionalServices.map((service) => (
                <tr
                  key={service.id}
                  className={selectedServiceId === service.id ? 'selected' : ''}
                  onClick={() => setSelectedServiceId(service.id)}
                >
                  <td style={{ textAlign: 'center' }}>
                    {selectedServiceId === service.id && <ChevronRight size={14} className="text-brand" />}
                  </td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={service.name}
                      onChange={(e) => handleServiceUpdate(service.id, 'name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="table-input"
                      value={service.description}
                      onChange={(e) => handleServiceUpdate(service.id, 'description', e.target.value)}
                      placeholder="Service details..."
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input
                      type="checkbox"
                      checked={service.enabled}
                      onChange={() => handleServiceUpdate(service.id, 'enabled', !service.enabled)}
                    />
                  </td>
                  <td>
                    <button
                      className="action-icon-btn text-error"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteServiceById(service.id);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-actions mt-16">
          <button className="btn-secondary btn-sm" onClick={addService}>
            <Plus size={14} />
            <span>Add Service</span>
          </button>
        </div>

        <div className="info-box mt-32">
          <Briefcase size={16} className="info-icon" />
          <p>Note: Use this table to register global additional services. Specific pricing for each service can be configured in their respective sub-menus in the sidebar.</p>
        </div>
      </div>
    </div>
  );

  const renderHandlingCharges = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Name:</label>
            <div className="input-with-icon">
              <Briefcase size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                value={handlingChargesState.name}
                onChange={(e) => handleHandlingUpdate('name', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Description:</label>
            <div className="input-with-icon align-start">
              <StickyNote size={16} className="input-icon" />
              <textarea
                className="form-control"
                style={{ height: '120px', padding: '12px 16px 12px 48px' }}
                value={handlingChargesState.description}
                onChange={(e) => handleHandlingUpdate('description', e.target.value)}
                placeholder="Enter service description..."
              />
            </div>
          </div>

          <div className="form-group">
            <label>Price:</label>
            <div className="path-input-group" style={{ marginBottom: 0 }}>
              <div className="input-with-icon" style={{ flex: 1 }}>
                <DollarSign size={16} className="input-icon" />
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={handlingChargesState.price}
                  onChange={(e) => handleHandlingUpdate('price', parseFloat(e.target.value))}
                />
              </div>
              <div className="input-with-icon" style={{ width: '100px' }}>
                <select
                  className="form-control"
                  value={handlingChargesState.unit}
                  onChange={(e) => handleHandlingUpdate('unit', e.target.value)}
                >
                  <option value="$">$</option>
                  <option value="%">%</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', color: 'var(--gray-400)', pointerEvents: 'none' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="switch-group mt-24">
          <Switch
            checked={handlingChargesState.allowUserToChoose}
            onChange={() => handleHandlingUpdate('allowUserToChoose', !handlingChargesState.allowUserToChoose)}
            label="Allow user to choose this service"
          />
        </div>

        <div className="price-matrix-card mt-32">
          <div className="master-header mb-16">
            <Coins size={18} className="text-brand" />
            <h3>Volume-based Handling Charges</h3>
          </div>

          <div className="settings-table-container">
            <table className="settings-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}></th>
                  <th>From (Items)</th>
                  <th>To (Items)</th>
                  <th>Price ($)</th>
                  <th style={{ width: '80px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {handlingPriceTiers.map((row) => (
                  <tr
                    key={row.id}
                    className={selectedHandlingRowId === row.id ? 'selected' : ''}
                    onClick={() => setSelectedHandlingRowId(row.id)}
                  >
                    <td style={{ textAlign: 'center' }}>
                      {selectedHandlingRowId === row.id && <ChevronRight size={14} className="text-brand" />}
                    </td>
                    <td>
                      <input
                        type="number"
                        className="table-input"
                        value={row.from}
                        onChange={(e) => handleHandlingPriceUpdate(row.id, 'from', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="table-input"
                        value={row.to === null ? '-' : row.to}
                        onChange={(e) => handleHandlingPriceUpdate(row.id, 'to', e.target.value === '-' ? null : e.target.value)}
                        placeholder="Unlimited"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        className="table-input"
                        value={row.price}
                        onChange={(e) => handleHandlingPriceUpdate(row.id, 'price', e.target.value)}
                      />
                    </td>
                    <td>
                      <button
                        className="action-icon-btn text-error"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteHandlingRowById(row.id);
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-actions mt-16">
            <button className="btn-secondary btn-sm" onClick={addHandlingRow}>
              <Plus size={14} />
              <span>Add Tier</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReceipt = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="switch-group mb-24">
          <Switch
            checked={receiptSettings.enabled}
            onChange={() => handleReceiptUpdate('enabled', !receiptSettings.enabled)}
            label="Enabled"
          />
        </div>

        <div className={`form-grid mt-24 ${!receiptSettings.enabled ? 'disabled-section' : ''}`}>
          <div className="form-group full-width">
            <label>Printer name:</label>
            <div className="input-with-icon">
              <Printer size={16} className="input-icon" />
              <select
                className="form-control"
                value={receiptSettings.printerName}
                onChange={(e) => handleReceiptUpdate('printerName', e.target.value)}
                disabled={!receiptSettings.enabled}
              >
                {availablePrinters.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '12px', color: 'var(--gray-400)', pointerEvents: 'none' }} />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Receipt template:</label>
            <div className="path-input-group">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <FileCode size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={receiptSettings.templatePath}
                  onChange={(e) => handleReceiptUpdate('templatePath', e.target.value)}
                  disabled={!receiptSettings.enabled}
                />
              </div>
              <button 
                className="btn-secondary browse-btn-sm" 
                disabled={!receiptSettings.enabled}
                onClick={() => triggerBrowse({ type: 'objectState', stateSetter: setReceiptSettings, key: 'templatePath' })}
              >
                <FolderOpen size={14} />
                <span>Browse</span>
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Photos in receipt:</label>
            <div className="input-with-icon">
              <ImageIcon size={16} className="input-icon" />
              <input
                type="number"
                className="form-control"
                value={receiptSettings.photosInReceipt}
                onChange={(e) => handleReceiptUpdate('photosInReceipt', parseInt(e.target.value))}
                disabled={!receiptSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <div className="info-box" style={{ margin: '8px 0' }}>
              <HelpCircle size={16} className="info-icon" />
              <p>Photo Kiosk can print the list of ordered images in receipt. You can restrict maximum number of images to print in receipt.</p>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Store Name:</label>
            <div className="input-with-icon">
              <Tag size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                value={receiptSettings.storeName}
                onChange={(e) => handleReceiptUpdate('storeName', e.target.value)}
                disabled={!receiptSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Store Address Line 1:</label>
            <div className="input-with-icon">
              <Layout size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                value={receiptSettings.address1}
                onChange={(e) => handleReceiptUpdate('address1', e.target.value)}
                disabled={!receiptSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Store Address Line 2:</label>
            <div className="input-with-icon">
              <Layout size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                value={receiptSettings.address2}
                onChange={(e) => handleReceiptUpdate('address2', e.target.value)}
                disabled={!receiptSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Store Email:</label>
            <div className="input-with-icon">
              <Mail size={16} className="input-icon" />
              <input
                type="email"
                className="form-control"
                value={receiptSettings.email}
                onChange={(e) => handleReceiptUpdate('email', e.target.value)}
                disabled={!receiptSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Thank You screen timeout (ms):</label>
            <div className="input-with-icon">
              <Clock size={16} className="input-icon" />
              <input
                type="number"
                className="form-control"
                value={receiptSettings.thankYouTimeout}
                onChange={(e) => handleReceiptUpdate('thankYouTimeout', parseInt(e.target.value))}
                disabled={!receiptSettings.enabled}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <div className="info-box" style={{ margin: '8px 0', borderLeftColor: '#F59E0B', backgroundColor: '#FFFBEB' }}>
              <HelpCircle size={16} className="info-icon" style={{ color: '#F59E0B' }} />
              <p style={{ color: '#92400E' }}>Auto-redirect to start screen after this timeout. Set 0 to disable. Default: 5000 ms.</p>
            </div>
          </div>

          <div className="form-group full-width mt-16">
            <button className="btn-secondary" style={{ width: 'fit-content' }} disabled={!receiptSettings.enabled}>
              <Printer size={16} />
              <span>Print test receipt</span>
            </button>
          </div>

          <div className="form-group full-width mt-24">
            <Switch
              checked={receiptSettings.customMachineIdEnabled}
              onChange={() => handleReceiptUpdate('customMachineIdEnabled', !receiptSettings.customMachineIdEnabled)}
              label="Enable custom Machine ID on receipt"
              disabled={!receiptSettings.enabled}
            />
          </div>

          <div className={`form-group full-width ${!receiptSettings.customMachineIdEnabled || !receiptSettings.enabled ? 'disabled-section' : ''}`}>
            <label>Machine ID:</label>
            <div className="input-with-icon">
              <Cpu size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                value={receiptSettings.machineId}
                onChange={(e) => handleReceiptUpdate('machineId', e.target.value)}
                disabled={!receiptSettings.customMachineIdEnabled || !receiptSettings.enabled}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderKioskSecurity = () => (
    <div className="settings-content-pane">
      <div className="settings-section">
        <div className="switch-group mb-24">
          <Switch
            checked={securitySettings.enablePatternLock}
            onChange={() => handleSecurityUpdate('enablePatternLock', !securitySettings.enablePatternLock)}
            label="Enable pattern lock for kiosk exit"
          />
        </div>

        <div className={`form-grid mt-24 ${!securitySettings.enablePatternLock ? 'disabled-section' : ''}`}>
          <div className="form-group full-width">
            <label>Exit PIN:</label>
            <div className="input-with-icon" style={{ maxWidth: '300px' }}>
              <ShieldCheck size={16} className="input-icon" />
              <input
                type="password"
                placeholder="Enter PIN"
                className="form-control"
                value={securitySettings.exitPin}
                onChange={(e) => handleSecurityUpdate('exitPin', e.target.value)}
                disabled={!securitySettings.enablePatternLock}
              />
            </div>
          </div>
        </div>

        <div className="info-box mt-32" style={{ flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <HelpCircle size={16} className="info-icon" style={{ marginTop: '4px' }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: '600', marginBottom: '8px', color: 'var(--gray-700)' }}>How to exit kiosk mode:</p>
              <ol style={{ paddingLeft: '20px', fontSize: '13px', color: 'var(--gray-500)', lineHeight: '1.8' }}>
                <li>Tap the <strong>TOP-LEFT CORNER</strong> of the screen 5 times quickly (within 3 seconds)</li>
                <li>The PIN entry dialog will appear</li>
                <li>Enter the PIN above and press Done</li>
                <li>The application will close</li>
              </ol>
            </div>
          </div>

          <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(0,0,0,0.03)', borderRadius: 'var(--radius-md)' }}>
            <p style={{ fontSize: '12px', color: 'var(--gray-500)' }}>
              <strong>Alternative method (requires keyboard):</strong><br />
              Press <strong>Ctrl+Shift+X</strong> to show the PIN dialog directly.
            </p>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '8px' }}>
            Note: All other methods to exit (Alt+Tab, Alt+F4, Windows key, etc.) are blocked.
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    if (activeCategory === 'Behavior') {
      if (activeSubCategory === 'General') return renderGeneralBehavior();
      if (activeSubCategory === 'Bluetooth') return renderBluetoothBehavior();
      if (activeSubCategory === 'Contact Info') return renderContactInfoBehavior();
      if (activeSubCategory === 'Callbacks') return renderCallbacksBehavior();
    }

    if (activeCategory === 'Image Editor') {
      if (activeSubCategory === 'General') return renderImageEditorGeneral();
      if (activeSubCategory === 'Crop Formats') return renderCropFormats();
    }

    if (activeCategory === 'Appearance') {
      if (activeSubCategory === 'General') return renderAppearanceGeneral();
      if (activeSubCategory === 'Welcome Screen') return renderAppearanceWelcomeScreen();
      if (activeSubCategory === 'Screens') return renderAppearanceScreens();
    }

    if (activeCategory === 'Paper Formats') return renderPaperFormats();
    if (activeCategory === 'Paper Types') return renderPaperTypes();

    if (activeCategory === 'Prices') {
      if (activeSubCategory === 'General') return renderPricesGeneral();
      if (priceTiers.includes(activeSubCategory)) return renderPriceTier(activeSubCategory);
    }

    if (activeCategory === 'Ordering Photos') {
      if (activeSubCategory === 'General') return renderOrderingPhotosGeneral();
      if (activeSubCategory === 'Arbitrary Format') return renderArbitraryFormat();
      if (activeSubCategory === 'DPOF') return renderDpof();
    }

    if (activeCategory === 'Printing Photos') return renderPrintingPhotos();
    if (activeCategory === 'Burning CD/DVD') return renderBurningCdDvd();

    if (activeCategory === 'Additional Services') {
      if (activeSubCategory === 'General') return renderAdditionalServicesGeneral();
      if (activeSubCategory === 'Handling charges') return renderHandlingCharges();
    }

    if (activeCategory === 'Receipt') return renderReceipt();
    if (activeCategory === 'Kiosk Security') return renderKioskSecurity();

    return (
      <div className="placeholder-content">
        <div className="placeholder-icon">
          {activeSubCategory
            ? categories.find(c => c.id === activeCategory)?.subCategories?.find(s => s.id === activeSubCategory)?.icon
            : categories.find(c => c.id === activeCategory)?.icon
          }
        </div>
        <h3>{activeSubCategory || activeCategory} Settings</h3>
        <p>Configuration options for {(activeSubCategory || activeCategory).toLowerCase()} will appear here as details are provided.</p>
      </div>
    );
  };

  const currentCategory = categories.find(c => c.id === activeCategory);
  const currentSubCategory = currentCategory?.subCategories?.find(s => s.id === activeSubCategory);

  return (
    <div className="settings-page">
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <Header
        title="Kiosk Configuration"
        subtitle="Manage behavior, appearance, and hardware settings for the photo kiosk."
      />

      <div className="settings-container">
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            <ul className="settings-nav-list">
              {categories.map((cat) => (
                <li key={cat.id} className="settings-nav-item">
                  <div
                    className={`settings-nav-link ${activeCategory === cat.id && !activeSubCategory ? 'active' : ''} ${activeCategory === cat.id ? 'current' : ''}`}
                    onClick={() => handleCategoryClick(cat)}
                  >
                    <div className="nav-link-content">
                      {cat.icon}
                      <span>{cat.name}</span>
                    </div>
                    {cat.subCategories && (
                      expandedCategories.includes(cat.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                    )}
                  </div>

                  {cat.subCategories && expandedCategories.includes(cat.id) && (
                    <ul className="settings-sub-nav">
                      {cat.subCategories.map(sub => (
                        <li key={sub.id} className="settings-sub-nav-item">
                          <button
                            className={`settings-sub-nav-link ${activeCategory === cat.id && activeSubCategory === sub.id ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveCategory(cat.id);
                              setActiveSubCategory(sub.id);
                            }}
                          >
                            {sub.icon}
                            <span>{sub.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="settings-main">
          <div className="settings-card">
            <div className="settings-card-header">
              <h2 className="category-title">{activeSubCategory || activeCategory}</h2>
            </div>

            <div className="settings-card-body">
              {renderContent()}
            </div>

            <div className="settings-footer">
              <div className="settings-actions">
                <button className="btn-primary">
                  <CheckCircle2 size={16} />
                  <span>Save Settings</span>
                </button>
                <button className="btn-secondary">Cancel</button>
                <button className="btn-secondary">Apply</button>
                <button className="btn-secondary help-btn">
                  <HelpCircle size={16} />
                  <span>Help</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
