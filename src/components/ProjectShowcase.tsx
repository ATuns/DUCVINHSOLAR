import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  MapPin,
  Zap,
  Calendar,
  CheckCircle2,
  Building2,
  Home,
  Sun,
  ShieldCheck,
  Edit3,
  Trash2,
  Plus,
  X,
  Save,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  Images,
  ZoomIn,
  Package,
  Search,
  Minus,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectItem, ComboProductSelection, Product } from '../types';
import { MultiImageInput } from './MultiImageInput';
import { buildProjectPath } from '../utils/siteRoutes';
import { ProductSvgThumbnail } from './ProductSvgThumbnail';

export const ProjectIllustration: React.FC<{
  type: ProjectItem['svgType'];
  imageUrl?: string;
  images?: string[];
  title?: string;
  enableCarousel?: boolean;
}> = ({ type, imageUrl, images, title, enableCarousel = true }) => {
  const gallery =
    Array.isArray(images) && images.length > 0
      ? images.filter(Boolean)
      : imageUrl
      ? [imageUrl]
      : [];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [failedSet, setFailedSet] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCurrentIdx(0);
    setFailedSet({});
  }, [imageUrl, images?.join('|')]);

  const validGallery = gallery.filter((_, idx) => !failedSet[idx]);

  if (validGallery.length > 0) {
    const safeIdx = currentIdx >= gallery.length ? 0 : currentIdx;
    const currentSrc = gallery[safeIdx] || validGallery[0];

    return (
      <div className="w-full h-full relative bg-slate-900 overflow-hidden group/projimg flex items-center justify-center">
        {/* Blurred ambient background image (~30% soft blur) */}
        <img
          src={currentSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-[5px] opacity-75 pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-slate-950/15 pointer-events-none" />

        {/* Foreground full image with feathered edges blending into the 30% blurred backdrop */}
        <img
          src={currentSrc}
          alt={title || 'Hình ảnh combo lắp đặt Đức Vinh Solar'}
          className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain object-center combo-feathered-edge transition-transform duration-500 group-hover:scale-[1.02]"
          onError={() => setFailedSet((prev) => ({ ...prev, [safeIdx]: true }))}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent pointer-events-none z-10" />

        {enableCarousel && gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
              }}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/projimg:opacity-100 transition-all z-20 shadow-md cursor-pointer"
              title="Ảnh trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIdx((prev) => (prev + 1) % gallery.length);
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/projimg:opacity-100 transition-all z-20 shadow-md cursor-pointer"
              title="Ảnh tiếp theo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 bg-slate-950/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIdx(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIdx ? 'w-5 bg-amber-400' : 'w-1.5 bg-white/60 hover:bg-white'
                  }`}
                  aria-label={`Xem ảnh ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  switch (type) {
    case 'rooftop':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full">
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#sky1)" />
          <circle cx="340" cy="45" r="22" fill="#f59e0b" opacity="0.9" />
          <circle cx="340" cy="45" r="35" fill="#f59e0b" opacity="0.2" />
          <polygon points="60,130 200,55 340,130" fill="#334155" stroke="#475569" strokeWidth="2" />
          <rect x="85" y="130" width="230" height="80" fill="#1e293b" />
          <polygon points="105,120 195,70 285,120 195,125" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.5" />
          <line x1="150" y1="95" x2="240" y2="95" stroke="#93c5fd" strokeWidth="1" opacity="0.6" />
          <line x1="195" y1="72" x2="195" y2="123" stroke="#93c5fd" strokeWidth="1" opacity="0.6" />
          <rect x="120" y="150" width="40" height="35" rx="3" fill="#38bdf8" opacity="0.25" />
          <rect x="235" y="150" width="45" height="35" rx="3" fill="#f59e0b" opacity="0.3" />
        </svg>
      );
    case 'factory':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full">
          <rect width="400" height="220" fill="#0f172a" />
          <circle cx="65" cy="45" r="20" fill="#f59e0b" />
          <polygon points="30,130 110,95 110,130 190,95 190,130 270,95 270,130 370,95 370,200 30,200" fill="#1e293b" stroke="#334155" strokeWidth="2" />
          <polygon points="40,124 105,98 105,115 40,135" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          <polygon points="120,124 185,98 185,115 120,135" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          <polygon points="200,124 265,98 265,115 200,135" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          <polygon points="280,124 360,98 360,115 280,135" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          <rect x="60" y="155" width="280" height="20" rx="3" fill="#0f172a" />
          <text x="200" y="169" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold">
            COMBO ĐIỆN MẶT TRỜI CÔNG NGHIỆP C&amp;I
          </text>
        </svg>
      );
    case 'villa':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full">
          <rect width="400" height="220" fill="#064e3b" />
          <circle cx="330" cy="50" r="24" fill="#fbbf24" />
          <rect x="70" y="100" width="260" height="95" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <polygon points="55,100 200,50 345,100" fill="#047857" />
          <polygon points="95,95 200,58 305,95" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.5" />
          <rect x="285" y="135" width="28" height="42" rx="3" fill="#10b981" opacity="0.8" />
          <text x="299" y="160" textAnchor="middle" fill="#022c22" fontSize="8" fontWeight="bold">BESS</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full">
          <rect width="400" height="220" fill="#090d16" />
          <path d="M 0 190 Q 200 160 400 190 L 400 220 L 0 220 Z" fill="#1e293b" />
          {[80, 160, 240, 320].map((x, idx) => (
            <g key={idx}>
              <line x1={x} y1="185" x2={x} y2="85" stroke="#64748b" strokeWidth="4" />
              <line x1={x} y1="85" x2={x + 22} y2="75" stroke="#64748b" strokeWidth="3" />
              <polygon points={`${x - 12},72 ${x + 12},64 ${x + 16},70 ${x - 8},78`} fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
              <circle cx={x + 22} cy="77" r="5" fill="#fde047" />
              <polygon points={`${x + 22},80 ${x - 5},185 ${x + 48},185`} fill="#fef08a" opacity="0.12" />
            </g>
          ))}
        </svg>
      );
  }
};

export const ProjectShowcase: React.FC = () => {
  const {
    projects,
    comboCategories,
    products,
    categories,
    selectedProject,
    isAdmin: isAdminEditMode,
    addProject,
    updateProject,
    deleteProject,
    addComboCategory,
    updateComboCategory,
    deleteComboCategory,
    openProjectPage,
    openProductPage,
    companyInfo
  } = useApp();

  const closeProjectPage = () => openProjectPage(null);

  const [activeType, setActiveType] = useState<string>('all');

  // Detail gallery active image & full-screen zoom
  const [detailImageIdx, setDetailImageIdx] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // Admin inline Add/Edit Combo Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState<string>(
    comboCategories[0]?.id || 'residential'
  );
  const [projCapacity, setProjCapacity] = useState('');
  const [projLocation, setProjLocation] = useState('');
  const [projDate, setProjDate] = useState('');
  const [projSaving, setProjSaving] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projEquipmentText, setProjEquipmentText] = useState('');
  const [projImages, setProjImages] = useState<string[]>([]);
  const [projSvgType, setProjSvgType] = useState<ProjectItem['svgType']>('rooftop');
  const [projComboProducts, setProjComboProducts] = useState<ComboProductSelection[]>([]);

  // Inline Combo Category quick management state
  const [isManagingComboCats, setIsManagingComboCats] = useState(false);
  const [newComboCatLabel, setNewComboCatLabel] = useState('');
  const [editingComboCatId, setEditingComboCatId] = useState<string | null>(null);
  const [editingComboCatLabel, setEditingComboCatLabel] = useState('');

  // Product picker filter state inside Combo Form
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerCategory, setPickerCategory] = useState<string>('all');

  useEffect(() => {
    setDetailImageIdx(0);
    setIsZoomOpen(false);
  }, [selectedProject?.id]);

  // Hide top navbar when zoomed
  useEffect(() => {
    if (isZoomOpen) {
      document.body.classList.add('image-zoom-open');
    } else {
      document.body.classList.remove('image-zoom-open');
    }
    return () => {
      document.body.classList.remove('image-zoom-open');
    };
  }, [isZoomOpen]);

  // Keyboard navigation in fullscreen zoom
  useEffect(() => {
    if (!isZoomOpen || !selectedProject) return;
    const gallery =
      Array.isArray(selectedProject.images) && selectedProject.images.length > 0
        ? selectedProject.images.filter(Boolean)
        : selectedProject.imageUrl
        ? [selectedProject.imageUrl]
        : [];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomOpen(false);
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        setDetailImageIdx((prev) => (prev + 1) % gallery.length);
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setDetailImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomOpen, selectedProject]);

  const filteredProjects =
    activeType === 'all' ? projects : projects.filter((p) => p.category === activeType);

  const productMap = useMemo(() => {
    const map = new Map<string, Product>();
    products.forEach((p) => map.set(p.id, p));
    return map;
  }, [products]);

  const pickerFilteredProducts = useMemo(() => {
    const kw = pickerSearch.trim().toLowerCase();
    return products
      .filter((p) => {
        if (pickerCategory !== 'all' && p.category !== pickerCategory) return false;
        if (!kw) return true;
        return (
          p.name.toLowerCase().includes(kw) ||
          p.sku.toLowerCase().includes(kw) ||
          p.brand.toLowerCase().includes(kw)
        );
      })
      .slice(0, 40);
  }, [products, pickerSearch, pickerCategory]);

  const getCategoryLabel = (cat: ProjectItem['category']) => {
    const found = comboCategories.find((c) => c.id === cat);
    if (found) return found.label;
    switch (cat) {
      case 'residential':
        return 'Combo hộ gia đình';
      case 'commercial':
        return 'Combo nhà xưởng & C&I';
      case 'hybrid':
        return 'Combo lưu trữ Hybrid';
      case 'lighting':
        return 'Combo chiếu sáng Solar';
      default:
        return cat || 'Combo lắp đặt';
    }
  };

  const resetForm = () => {
    setIsFormOpen(false);
    setEditingProjId(null);
    setProjTitle('');
    setProjCategory(comboCategories[0]?.id || 'residential');
    setProjCapacity('');
    setProjLocation('');
    setProjDate('');
    setProjSaving('');
    setProjDesc('');
    setProjEquipmentText('');
    setProjImages([]);
    setProjSvgType('rooftop');
    setProjComboProducts([]);
    setPickerSearch('');
    setPickerCategory('all');
  };

  const handleOpenAddForm = () => {
    resetForm();
    setProjDate('Bảo hành chính hãng tới 12 năm');
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (proj: ProjectItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingProjId(proj.id);
    setProjTitle(proj.title);
    setProjCategory(proj.category);
    setProjCapacity(proj.capacity);
    setProjLocation(proj.location);
    setProjDate(proj.completionDate);
    setProjSaving(proj.estimatedSaving);
    setProjDesc(proj.description);
    setProjEquipmentText((proj.keyEquipment || []).join('\n'));
    const imgs =
      Array.isArray(proj.images) && proj.images.length > 0
        ? proj.images
        : proj.imageUrl
        ? [proj.imageUrl]
        : [];
    setProjImages(imgs);
    setProjSvgType(proj.svgType);
    setProjComboProducts(
      Array.isArray(proj.comboProducts)
        ? proj.comboProducts.map((cp) => ({
            productId: cp.productId,
            quantity: Math.max(1, Number(cp.quantity) || 1)
          }))
        : []
    );
    setIsFormOpen(true);
  };

  const handleAddProductToCombo = (productId: string) => {
    setProjComboProducts((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateComboProductQty = (productId: string, nextQty: number) => {
    const validQty = Math.max(1, Math.floor(nextQty) || 1);
    setProjComboProducts((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: validQty } : item
      )
    );
  };

  const handleRemoveProductFromCombo = (productId: string) => {
    setProjComboProducts((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;

    const cleanImages = projImages.map((img) => img.trim()).filter(Boolean);
    const cleanComboProducts = projComboProducts.filter((cp) => cp.productId && cp.quantity > 0);

    const payload: Omit<ProjectItem, 'id'> = {
      title: projTitle.trim(),
      category: projCategory,
      capacity: projCapacity.trim() || 'Trọn gói tiêu chuẩn',
      location: projLocation.trim() || 'Áp dụng toàn quốc',
      completionDate: projDate.trim() || 'Bảo hành chính hãng',
      estimatedSaving: projSaving.trim() || 'Tiết kiệm 70 - 90% chi phí điện',
      description: projDesc.trim(),
      keyEquipment: projEquipmentText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      comboProducts: cleanComboProducts,
      images: cleanImages,
      imageUrl: cleanImages[0] || undefined,
      svgType: projSvgType
    };

    if (editingProjId) {
      updateProject(editingProjId, payload);
    } else {
      addProject(payload);
    }

    resetForm();
  };

  const renderAdminComboForm = () => {
    if (!isAdminEditMode || !isFormOpen) return null;

    return (
      <form
        onSubmit={handleSaveProject}
        className="mb-10 bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-400 shadow-xl space-y-6"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 uppercase">
            <Edit3 className="w-5 h-5 text-amber-500" />
            {editingProjId ? 'CHỈNH SỬA GÓI COMBO LẮP ĐẶT' : 'TẠO GÓI COMBO LẮP ĐẶT MỚI'}
          </h3>
          <button
            type="button"
            onClick={resetForm}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Tên gói Combo lắp đặt *
            </label>
            <input
              type="text"
              required
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              placeholder="VD: Combo Điện Mặt Trời Hộ Gia Đình 6kWp Hòa Lưới Có Lưu Trữ 5.12kWh"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700">
                Loại Combo
              </label>
              <button
                type="button"
                onClick={() => setIsManagingComboCats((prev) => !prev)}
                className="text-[11px] font-bold text-amber-600 hover:text-amber-700 underline cursor-pointer"
              >
                {isManagingComboCats ? 'Đóng quản lý loại' : '+ Quản lý loại Combo'}
              </button>
            </div>
            <select
              value={projCategory}
              onChange={(e) => setProjCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-amber-500 focus:outline-none"
            >
              {comboCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {isManagingComboCats && (
            <div className="sm:col-span-2 lg:col-span-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-800 uppercase">
                  QUẢN LÝ CÁC LOẠI COMBO ({comboCategories.length})
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={newComboCatLabel}
                  onChange={(e) => setNewComboCatLabel(e.target.value)}
                  placeholder="Nhập tên loại Combo mới (VD: Combo Bơm Nước Solar)..."
                  className="flex-1 min-w-[220px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs focus:border-amber-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newComboCatLabel.trim()) return;
                    const created = addComboCategory(newComboCatLabel.trim());
                    setProjCategory(created.id);
                    setNewComboCatLabel('');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Thêm loại mới
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {comboCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                  >
                    {editingComboCatId === cat.id ? (
                      <div className="flex items-center gap-1.5 flex-1">
                        <input
                          type="text"
                          value={editingComboCatLabel}
                          onChange={(e) => setEditingComboCatLabel(e.target.value)}
                          className="flex-1 px-2 py-1 rounded border border-amber-400 text-xs focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (editingComboCatLabel.trim()) {
                              updateComboCategory(cat.id, {
                                label: editingComboCatLabel.trim(),
                                shortLabel: editingComboCatLabel.trim()
                              });
                            }
                            setEditingComboCatId(null);
                          }}
                          className="px-2 py-1 rounded bg-emerald-600 text-white font-bold text-[11px] cursor-pointer"
                        >
                          Lưu
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingComboCatId(null)}
                          className="px-2 py-1 rounded bg-slate-200 text-slate-700 font-bold text-[11px] cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <>
                        <span className="font-bold text-slate-800 truncate">{cat.label}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingComboCatId(cat.id);
                              setEditingComboCatLabel(cat.label);
                            }}
                            className="p-1 rounded text-slate-500 hover:text-amber-600 hover:bg-amber-50 cursor-pointer"
                            title="Đổi tên loại Combo"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {comboCategories.length > 1 && (
                            <button
                              type="button"
                              onClick={() => deleteComboCategory(cat.id)}
                              className="p-1 rounded text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                              title="Xóa loại Combo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Công suất / Cấu hình chính
            </label>
            <input
              type="text"
              value={projCapacity}
              onChange={(e) => setProjCapacity(e.target.value)}
              placeholder="VD: 6 kWp + Pin lưu trữ 5.12kWh"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Đối tượng phù hợp / Giá tham khảo
            </label>
            <input
              type="text"
              value={projLocation}
              onChange={(e) => setProjLocation(e.target.value)}
              placeholder="VD: Phù hợp hóa đơn điện 2 - 4 triệu/tháng"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Chế độ bảo hành / Thời gian lắp
            </label>
            <input
              type="text"
              value={projDate}
              onChange={(e) => setProjDate(e.target.value)}
              placeholder="VD: Bảo hành tới 12 năm - Lắp trong 1 ngày"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* INTERACTIVE PRODUCT SELECTOR FOR COMBO */}
          <div className="sm:col-span-2 lg:col-span-3 bg-amber-50/60 border-2 border-amber-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                  <Package className="w-4 h-4 text-amber-600" />
                  CHỌN CÁC SẢN PHẨM ĐƯA VÀO COMBO ({projComboProducts.length} sản phẩm đã chọn)
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tìm và nhấp chọn các sản phẩm từ kho hàng bên dưới, sau đó điều chỉnh số lượng tương ứng trong gói Combo.
                </p>
              </div>
            </div>

            {/* Selected Products List */}
            {projComboProducts.length > 0 ? (
              <div className="space-y-2 bg-white p-3.5 rounded-xl border border-amber-200 shadow-xs">
                <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wider mb-1">
                  DANH SÁCH THIẾT BỊ ĐÃ CHỌN TRONG COMBO:
                </div>
                <div className="divide-y divide-slate-100">
                  {projComboProducts.map((item) => {
                    const product = productMap.get(item.productId);
                    const thumb =
                      (Array.isArray(product?.images) && product?.images[0]) ||
                      product?.imageUrl;
                    return (
                      <div
                        key={item.productId}
                        className="py-2.5 first:pt-1 last:pb-1 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                            {thumb ? (
                              <img
                                src={thumb}
                                alt={product?.name || item.productId}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : (
                              <ProductSvgThumbnail
                                type={product?.svgType || 'panel'}
                                name={product?.name || 'Thiết bị Solar'}
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {product ? product.name : `Sản phẩm (${item.productId})`}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {product ? `${product.brand} • Mã: ${product.sku}` : 'Sản phẩm trong kho'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-semibold text-slate-600">Số lượng:</span>
                          <div className="flex items-center border border-slate-300 rounded-lg bg-slate-50 overflow-hidden">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateComboProductQty(item.productId, item.quantity - 1)
                              }
                              className="px-2 py-1 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                              title="Giảm số lượng"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(e) =>
                                handleUpdateComboProductQty(
                                  item.productId,
                                  parseInt(e.target.value, 10) || 1
                                )
                              }
                              className="w-12 text-center text-xs font-black text-slate-900 bg-white py-1 border-x border-slate-300 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateComboProductQty(item.productId, item.quantity + 1)
                              }
                              className="px-2 py-1 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                              title="Tăng số lượng"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-xs text-slate-500 min-w-[32px]">
                            {product?.unit || 'cái'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveProductFromCombo(item.productId)}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Xóa khỏi combo"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-white/80 border border-dashed border-amber-300 rounded-xl p-4 text-center text-xs text-slate-500">
                Chưa có sản phẩm nào được chọn vào Combo. Hãy tìm và bấm nút <strong>"+ Thêm vào Combo"</strong> ở danh sách bên dưới.
              </div>
            )}

            {/* Search & Filter Catalog to Pick Products */}
            <div className="space-y-2.5 pt-2">
              <div className="grid sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder="Gõ tên sản phẩm, hãng hoặc mã SKU để tìm thêm vào combo..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <select
                    value={pickerCategory}
                    onChange={(e) => setPickerCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                  >
                    <option value="all">Tất cả danh mục ({products.length})</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                {pickerFilteredProducts.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500">
                    Không tìm thấy sản phẩm phù hợp với từ khóa.
                  </div>
                ) : (
                  pickerFilteredProducts.map((prod) => {
                    const selectedItem = projComboProducts.find(
                      (cp) => cp.productId === prod.id
                    );
                    const thumb =
                      (Array.isArray(prod.images) && prod.images[0]) || prod.imageUrl;

                    return (
                      <div
                        key={prod.id}
                        className="p-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                            {thumb ? (
                              <img
                                src={thumb}
                                alt={prod.name}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : (
                              <ProductSvgThumbnail type={prod.svgType} name={prod.name} />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-slate-800 truncate">
                              {prod.name}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {prod.brand} • SKU: {prod.sku}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddProductToCombo(prod.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                            selectedItem
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-xs'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {selectedItem
                            ? `Đã chọn (${selectedItem.quantity} ${prod.unit || 'cái'})`
                            : 'Thêm vào Combo'}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* MULTIPLE IMAGE UPLOADER FOR COMBO */}
          <div className="sm:col-span-2 lg:col-span-3">
            <MultiImageInput
              label="Bộ sưu tập hình ảnh thực tế của Combo (Tải lên nhiều ảnh từ máy hoặc dán link ảnh)"
              images={projImages}
              onChange={setProjImages}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Mô tả chi tiết gói Combo lắp đặt
            </label>
            <textarea
              rows={3}
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              placeholder="Mô tả nguyên lý hoạt động, ưu điểm nổi bật và lợi ích khi lắp đặt gói Combo này..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Vật tư phụ &amp; phụ kiện đi kèm (Mỗi dòng 1 mục)
            </label>
            <textarea
              rows={3}
              value={projEquipmentText}
              onChange={(e) => setProjEquipmentText(e.target.value)}
              placeholder={`Khung ray nhôm Anode AL6005-T5\nTủ điện DC/AC tích hợp ATS\nDây cáp Solar 4.0mm2 & đầu MC4`}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={resetForm}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-100 cursor-pointer"
          >
            Hủy bỏ
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Lưu gói Combo lắp đặt
          </button>
        </div>
      </form>
    );
  };

  // ============================================================================
  // STANDALONE FULL-SCREEN COMBO DETAIL PAGE (/combo-lap-dat/:slug)
  // ============================================================================
  if (selectedProject) {
    const gallery =
      Array.isArray(selectedProject.images) && selectedProject.images.length > 0
        ? selectedProject.images.filter(Boolean)
        : selectedProject.imageUrl
        ? [selectedProject.imageUrl]
        : [];
    const safeIdx = detailImageIdx >= gallery.length ? 0 : detailImageIdx;
    const currentImage = gallery[safeIdx];

    const resolvedComboProducts = (selectedProject.comboProducts || []).map((cp) => ({
      selection: cp,
      product: productMap.get(cp.productId)
    }));

    const otherCombos = projects.filter((p) => p.id !== selectedProject.id).slice(0, 3);

    return (
      <section className="py-8 sm:py-12 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb & Back Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <a
              href="/combo-lap-dat"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                e.preventDefault();
                closeProjectPage();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border border-slate-200/80 shadow-xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-600" />
              Quay lại danh sách Combo lắp đặt
            </a>

            {isAdminEditMode && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => handleOpenEditForm(selectedProject, e)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  Sửa gói Combo này
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteProject(selectedProject.id, () => {
                      closeProjectPage();
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Xóa Combo
                </button>
              </div>
            )}
          </div>

          {renderAdminComboForm()}

          {/* Main Combo Article Card */}
          <article className="bg-white rounded-3xl border border-slate-200/90 shadow-lg overflow-hidden">
            {/* Hero Image Gallery */}
            <div className="relative bg-slate-950">
              <div
                onClick={() => {
                  if (gallery.length > 0) setIsZoomOpen(true);
                }}
                className={`relative h-72 sm:h-[420px] lg:h-[480px] w-full overflow-hidden flex items-center justify-center ${
                  gallery.length > 0 ? 'cursor-zoom-in group/heroimg' : ''
                }`}
              >
                {gallery.length > 0 ? (
                  <>
                    {/* Blurred ambient background image (~30% soft blur) */}
                    <img
                      src={currentImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-[6px] opacity-75 pointer-events-none select-none"
                    />
                    <div className="absolute inset-0 bg-slate-950/15 pointer-events-none" />

                    {/* Foreground full image with feathered edges blending into the 30% blurred backdrop */}
                    <img
                      src={currentImage}
                      alt={selectedProject.title}
                      className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain object-center combo-feathered-edge transition-transform duration-500 group-hover/heroimg:scale-[1.01]"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsZoomOpen(true);
                      }}
                      title="Phóng to ảnh"
                      aria-label="Phóng to ảnh"
                      className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/15 shadow-lg cursor-pointer transition-all"
                    >
                      <ZoomIn className="w-4 h-4 text-amber-400" />
                    </button>
                  </>
                ) : (
                  <ProjectIllustration
                    type={selectedProject.svgType}
                    imageUrl={selectedProject.imageUrl}
                    images={selectedProject.images}
                    title={selectedProject.title}
                    enableCarousel={false}
                  />
                )}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-all z-20 shadow-lg border border-white/15 cursor-pointer"
                      title="Ảnh trước"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailImageIdx((prev) => (prev + 1) % gallery.length);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-all z-20 shadow-lg border border-white/15 cursor-pointer"
                      title="Ảnh tiếp theo"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 z-20">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold border border-white/15 uppercase">
                    {getCategoryLabel(selectedProject.category)}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-md">
                    <Zap className="w-3.5 h-3.5" />
                    {selectedProject.capacity}
                  </span>
                </div>
              </div>

              {/* Thumbnail Strip when multiple images exist */}
              {gallery.length > 1 && (
                <div className="bg-slate-900/95 border-t border-white/10 px-4 sm:px-6 py-3 flex items-center gap-2.5 overflow-x-auto">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 shrink-0 mr-1">
                    <Images className="w-4 h-4 text-amber-400" />
                    {gallery.length} ảnh thực tế:
                  </span>
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setDetailImageIdx(idx)}
                      className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        idx === safeIdx
                          ? 'border-amber-400 scale-105 shadow-md'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${selectedProject.title} - ảnh ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Combo Body Content */}
            <div className="p-6 sm:p-10">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight mb-6">
                {selectedProject.title}
              </h1>

              {/* Key Metrics Row */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block font-medium">
                      Đối tượng &amp; phạm vi áp dụng
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {selectedProject.location}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block font-medium">
                      Chế độ bảo hành &amp; thi công
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {selectedProject.completionDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* DANH SÁCH SẢN PHẨM TRONG COMBO */}
              {resolvedComboProducts.length > 0 && (
                <div className="mb-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                      <Package className="w-5 h-5 text-amber-600" />
                      DANH SÁCH THIẾT BỊ CHÍNH TRONG GÓI COMBO ({resolvedComboProducts.length} hạng mục)
                    </h2>
                    <span className="text-xs text-slate-500">
                      Nhấp vào từng sản phẩm để xem thông số kỹ thuật chi tiết
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {resolvedComboProducts.map(({ selection, product }) => {
                      const thumb =
                        (Array.isArray(product?.images) && product?.images[0]) ||
                        product?.imageUrl;

                      return (
                        <div
                          key={selection.productId}
                          onClick={() => {
                            if (product) openProductPage(product);
                          }}
                          className={`group rounded-2xl border border-slate-200 bg-white hover:border-amber-400 hover:shadow-md p-4 flex items-center gap-4 transition-all ${
                            product ? 'cursor-pointer' : ''
                          }`}
                        >
                          <div className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden shrink-0 flex items-center justify-center p-1.5">
                            {thumb ? (
                              <img
                                src={thumb}
                                alt={product?.name || selection.productId}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                              />
                            ) : (
                              <ProductSvgThumbnail
                                type={product?.svgType || 'panel'}
                                name={product?.name || 'Thiết bị Solar'}
                              />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-slate-950 text-xs font-black">
                                Số lượng: {selection.quantity} {product?.unit || 'cái'}
                              </span>
                              {product?.brand && (
                                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold">
                                  {product.brand}
                                </span>
                              )}
                            </div>

                            <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2">
                              {product ? product.name : `Thiết bị mã ${selection.productId}`}
                            </h3>

                            {product && (
                              <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
                                <span>Mã SKU: {product.sku}</span>
                                <span className="inline-flex items-center gap-1 font-bold text-amber-600 group-hover:translate-x-0.5 transition-transform">
                                  Xem thiết bị
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Detailed Description & Auxiliary Equipment */}
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider">
                    CHI TIẾT GÓI COMBO &amp; NGUYÊN LÝ VẬN HÀNH
                  </h2>
                  <div className="text-slate-700 text-base leading-relaxed whitespace-pre-line bg-slate-50/70 p-5 sm:p-6 rounded-2xl border border-slate-200/70">
                    {selectedProject.description}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-7 rounded-2xl shadow-md">
                  <h2 className="text-sm font-black text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    VẬT TƯ PHỤ &amp; HẠNG MỤC TRỌN GÓI ĐI KÈM
                  </h2>
                  {selectedProject.keyEquipment && selectedProject.keyEquipment.length > 0 ? (
                    <ul className="space-y-3">
                      {selectedProject.keyEquipment.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-200 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-300">
                      Bao gồm đầy đủ phụ kiện khung giàn nhôm, dây cáp DC Solar, tủ điện bảo vệ và hướng dẫn kỹ thuật lắp đặt đồng bộ.
                    </p>
                  )}

                  <div className="mt-6 pt-6 border-t border-slate-800 space-y-3">
                    <p className="text-xs text-slate-400">
                      Bạn muốn tùy chỉnh số lượng tấm pin, nâng cấp dung lượng lưu trữ hoặc nhận báo giá trọn gói cho gói Combo này?
                    </p>
                    <a
                      href={`https://zalo.me/${companyInfo.hotlineZalo.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm transition-all shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Nhận báo giá Combo qua Zalo ({companyInfo.hotlineZalo})
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Other Combos */}
          {otherCombos.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-slate-900 uppercase">
                  CÁC GÓI COMBO LẮP ĐẶT KHÁC
                </h2>
                <a
                  href="/combo-lap-dat"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                    e.preventDefault();
                    closeProjectPage();
                  }}
                  className="text-sm font-bold text-amber-600 hover:text-amber-700 cursor-pointer"
                >
                  Xem tất cả ({projects.length}) &rarr;
                </a>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {otherCombos.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => openProjectPage(proj)}
                    className="apple-glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col"
                  >
                    <div className="h-44 relative overflow-hidden">
                      <ProjectIllustration
                        type={proj.svgType}
                        imageUrl={proj.imageUrl}
                        images={proj.images}
                        title={proj.title}
                        enableCarousel={false}
                      />
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                        {proj.capacity}
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-600 transition-colors line-clamp-2 mb-2">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="truncate">{proj.location}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FULL-SCREEN IMAGE ZOOM LIGHTBOX */}
        {isZoomOpen &&
          gallery.length > 0 &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              onClick={() => setIsZoomOpen(false)}
              className="fixed inset-0 z-[999] bg-black/95 flex flex-col items-center justify-center p-3 sm:p-6 select-none"
            >
              <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                {gallery.length > 1 && (
                  <span className="px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold">
                    Ảnh {safeIdx + 1} / {gallery.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomOpen(false);
                  }}
                  className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Đóng
                </button>
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDetailImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
                    }}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer z-30"
                    title="Ảnh trước"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDetailImageIdx((prev) => (prev + 1) % gallery.length);
                    }}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer z-30"
                    title="Ảnh tiếp theo"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              <img
                src={currentImage}
                alt={selectedProject.title}
                onClick={(e) => e.stopPropagation()}
                className="max-w-[95vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </div>,
            document.body
          )}
      </section>
    );
  }

  // ============================================================================
  // MAIN COMBO LISTING VIEW (/combo-lap-dat or Home section)
  // ============================================================================
  return (
    <section id="projects-section" className="py-16 bg-slate-100/60 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Package className="w-3.5 h-3.5" />
              CẤU HÌNH ĐỒNG BỘ &amp; TỐI ƯU CHI PHÍ
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight uppercase">
              COMBO LẮP ĐẶT <span className="text-amber-600">ĐIỆN MẶT TRỜI</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Các gói Combo kết hợp sẵn tấm pin, biến tần Inverter, pin lưu trữ Lithium và phụ kiện đồng bộ chính hãng tại Kho Đức Vinh Solar giúp bạn dễ dàng lựa chọn theo đúng nhu cầu sử dụng.
            </p>
          </div>

          {/* Filter Pills + Admin Add Button */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'Tất cả Combo', icon: <Sun className="w-3.5 h-3.5" /> },
              ...comboCategories.map((cat) => {
                const icon =
                  cat.id === 'residential' ? (
                    <Home className="w-3.5 h-3.5" />
                  ) : cat.id === 'hybrid' ? (
                    <Zap className="w-3.5 h-3.5" />
                  ) : cat.id === 'commercial' ? (
                    <Building2 className="w-3.5 h-3.5" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  );
                return {
                  id: cat.id,
                  label: cat.shortLabel || cat.label,
                  icon
                };
              })
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveType(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeType === tab.id
                    ? 'bg-slate-900 text-amber-400 shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}

            {isAdminEditMode && (
              <button
                type="button"
                onClick={handleOpenAddForm}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                + Thêm gói Combo mới
              </button>
            )}
          </div>
        </div>

        {/* Admin Inline Add/Edit Combo Form */}
        {renderAdminComboForm()}

        {/* Combo Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project) => {
            const galleryCount = Array.isArray(project.images)
              ? project.images.filter(Boolean).length
              : project.imageUrl
              ? 1
              : 0;

            const comboItems = (project.comboProducts || []).map((cp) => ({
              selection: cp,
              product: productMap.get(cp.productId)
            }));

            return (
              <div
                key={project.id}
                onClick={() => openProjectPage(project)}
                className="apple-glass-card rounded-3xl overflow-hidden transition-all duration-300 group flex flex-col relative cursor-pointer"
              >
                {/* Admin Quick Edit/Delete Overlay */}
                {isAdminEditMode && (
                  <div
                    className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-amber-400/40 shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={(e) => handleOpenEditForm(project, e)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                      title="Sửa gói Combo"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Sửa Combo
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProject(project.id);
                      }}
                      className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
                      title="Xóa gói Combo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Visual Header */}
                <div className="h-56 sm:h-64 relative overflow-hidden">
                  <ProjectIllustration
                    type={project.svgType}
                    imageUrl={project.imageUrl}
                    images={project.images}
                    title={project.title}
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 z-10 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold border border-white/15 uppercase">
                      {getCategoryLabel(project.category)}
                    </span>
                    {galleryCount > 1 && (
                      <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/15 flex items-center gap-1">
                        <Images className="w-3.5 h-3.5" />
                        {galleryCount} ảnh
                      </span>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">
                    <span className="px-3.5 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center gap-1 shadow-lg">
                      <Zap className="w-3.5 h-3.5" />
                      {project.capacity}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mb-2.5">
                      <span className="flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        {project.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {project.completionDate}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                      <a
                        href={buildProjectPath(project)}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                          e.preventDefault();
                        }}
                        className="hover:underline"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Selected Products in Combo Preview */}
                  <div className="pt-4 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
                      CẤU HÌNH SẢN PHẨM TRONG COMBO:
                    </span>

                    {comboItems.length > 0 ? (
                      <div className="space-y-2 mb-3">
                        {comboItems.map(({ selection, product }) => (
                          <div
                            key={selection.productId}
                            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-black shrink-0">
                                {selection.quantity} {product?.unit || 'cái'}
                              </span>
                              <span className="font-bold text-slate-900 truncate">
                                {product ? product.name : `Thiết bị (${selection.productId})`}
                              </span>
                            </div>
                            {product?.brand && (
                              <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                                {product.brand}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-2">
                        {(project.keyEquipment || []).map((eq, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-1.5 text-xs text-slate-700 font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{eq}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-600 group-hover:text-amber-700 flex items-center gap-1">
                        Xem chi tiết Combo &amp; danh sách thiết bị &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
