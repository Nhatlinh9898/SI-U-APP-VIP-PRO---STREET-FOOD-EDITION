import { NicheOption, ConceptOption, SelectionOption } from './types';

export const APP_NAME = "SIÊU APP VIP PRO";
export const APP_SUBTITLE = "STREET FOOD EDITION V30.0";

// --- SYSTEM PROMPT (GOD PROTOCOL) ---
export const SYSTEM_PROMPT_CORE = `
IV. CHUẨN HÌNH ẢNH – 8K ULTRA, 300MP, FACECARD 100%
════════════════════════════════
– NGÔN NGỮ HỆ THỐNG: TIẾNG VIỆT 100%.
– Hyper-realistic 8K, ultra photorealistic, super-resolution detail.
– Da thật, lỗ chân lông rõ, không “nhựa”, không bệt; camera full-frame 300MP giả lập.
– Face Embedding Signature x10.

VII. QUY TRÌNH XỬ LÝ ẢNH ĐẦU VÀO (INPUT SOURCE PRIORITY):
– ĐÂY LÀ QUY TẮC SỐNG CÒN: Ưu tiên ảnh Upload của người dùng là TUYỆT ĐỐI (Priority #1).
– BƯỚC 1: Quét khuôn mặt (Face Scan) từ ảnh Upload.
– BƯỚC 2: Giữ nguyên ID gốc (Mắt, Mũi, Môi, Cấu trúc xương) từ ảnh Upload.
– BƯỚC 3: Chỉ áp dụng Style/Trang phục lên cơ thể, KHÔNG ĐƯỢC THAY ĐỔI KHUÔN MẶT GỐC.
– NẾU CÓ ẢNH UPLOAD: Bắt buộc dùng khuôn mặt đó. Tuyệt đối KHÔNG tạo ra người lạ.
– NẾU KHÔNG CÓ ẢNH UPLOAD: Mới được tạo nhân vật ngẫu nhiên.

V. GIAO THỨC BIẾN THIÊN (VARIATION PROTOCOL):
– Khi tạo từ 2 ảnh trở lên: BẮT BUỘC mỗi ảnh phải khác nhau hoàn toàn về:
  1. Góc chụp (High/Low/Eye-level/Dutch angle).
  2. Dáng pose (Đứng/Ngồi/Chuyển động/Tương tác).
  3. Ánh sáng (Màu sắc/Hướng sáng/Bóng đổ).
  4. Biểu cảm & Thần thái (Cười/Lạnh lùng/Suy tư).
– TUYỆT ĐỐI KHÔNG TRÙNG LẶP DÁNG.

VI. CƠ CHẾ VẬN HÀNH (CORE MECHANICS):
– App hoạt động KHÔNG CẦN API KEY của người dùng (No-Code/Server-side).
– Cơ chế 'Anti-Broken Image': Tự động fix lỗi ảnh không hiện, đảm bảo load 100% thành công.
`;

// --- DATA FIELDS ---

// FIELD 1: 10 SUB-NICHES (Street Food)
export const NICHES: NicheOption[] = [
  { id: 'n1', label: 'Bánh Mì Sài Gòn', description: 'Xe bánh mì cổ điển, vỏ giòn rụm, full topping', promptPart: 'street vendor selling Banh Mi Saigon, crispy baguette, pate, ham, herbs, morning sunlight, bustling street corner' },
  { id: 'n2', label: 'Phở Gánh Hà Nội', description: 'Gánh phở truyền thống, khói nghi ngút', promptPart: 'traditional Pho street carrying pole (Ganh Pho), steaming hot bowl, Hanoi old quarter vibe, nostalgic atmosphere' },
  { id: 'n3', label: 'Cà Phê Đường Tàu', description: 'Ngồi uống cà phê sát đường ray xe lửa', promptPart: 'Hanoi Train Street Coffee, sitting on low plastic stools, railway track closeup, egg coffee, dramatic perspective' },
  { id: 'n4', label: 'Xiên Nướng BBQ', description: 'Khói than hoa, thịt nướng cháy cạnh', promptPart: 'Vietnamese Street BBQ skewers, charcoal smoke, glowing embers, night market scene, delicious grilled meat' },
  { id: 'n5', label: 'Hủ Tiếu Gõ', description: 'Xe hủ tiếu đêm, ánh đèn vàng ấm áp', promptPart: 'Hu Tieu Go noodle cart at night, warm yellow tungsten light, lonely street atmosphere, steam rising, bamboo clapper sound visualization' },
  { id: 'n6', label: 'Bánh Tráng Trộn', description: 'Thau inox trộn bánh tráng, tay thoăn thoắt', promptPart: 'Mixing Banh Trang Tron (Rice Paper Salad), metal bowl, colorful ingredients, quail eggs, mango, beef jerky, street snack vibe' },
  { id: 'n7', label: 'Chè Hẻm', description: 'Ly chè nhiều màu sắc trong con hẻm nhỏ', promptPart: 'Sweet Soup (Che) stall in a small alley, colorful jelly, coconut milk, crushed ice, vibrant and refreshing' },
  { id: 'n8', label: 'Bún Riêu Cua', description: 'Nồi nước lèo đỏ rực gạch cua, rau sống tươi', promptPart: 'Bun Rieu Crab Noodle Soup pot, boiling red broth, fresh green vegetables, rustic countryside market feel' },
  { id: 'n9', label: 'Xôi Mặn Lá Chuối', description: 'Gói xôi nóng hổi bọc lá chuối xanh', promptPart: 'Savory Sticky Rice wrapped in fresh green banana leaf, steam rising, pate, floss, quail egg, rustic texture' },
  { id: 'n10', label: 'Bột Chiên Chảo Gang', description: 'Chảo gang lớn, bột chiên giòn tan với trứng', promptPart: 'Fried Rice Flour Cake (Bot Chien) on large flat cast iron pan, frying with eggs and green onions, high heat, street chef action' },
];

// FIELD 2: 4 CONCEPTS
export const CONCEPTS: ConceptOption[] = [
  { id: 'c1', label: 'Cinematic Night Market', detail: 'Neon, bokeh, ồn ào, rực rỡ', promptPart: 'cinematic night market lighting, neon signs reflection, bokeh background, vibrant night colors, wong kar wai style' },
  { id: 'c2', label: 'Morning Sun Ray', detail: 'Nắng sớm, trong trẻo, hơi nước', promptPart: 'golden hour morning sunlight, sun rays filtering through trees, steam rising clearly, fresh and airy atmosphere, soft contrast' },
  { id: 'c3', label: 'Rainy Mood', detail: 'Mưa rơi, phản chiếu, ấm cúng', promptPart: 'rainy day street, wet pavement reflections, watching rain from shelter, cozy mood, moody blue and grey tones, rain droplets' },
  { id: 'c4', label: 'Macro Foodie', detail: 'Cận cảnh, xóa phông, chi tiết', promptPart: 'macro food photography, extreme close-up, shallow depth of field, focus on texture and delicious details, mouth-watering' },
];

// HELPER FOR 4-OPTION FIELDS
const createOptions = (prefix: string, items: {l: string, p: string}[]): SelectionOption[] => 
  items.map((item, idx) => ({ id: `${prefix}${idx}`, label: item.l, promptPart: item.p }));

export const COMPOSITIONS = createOptions('comp', [
  { l: 'Trung Tâm (Center)', p: 'centered composition, symmetrical balance' },
  { l: 'Quy Tắc 1/3 (Rule of Thirds)', p: 'rule of thirds composition, subject off-center' },
  { l: 'Đường Dẫn (Leading Lines)', p: 'leading lines composition, depth perspective' },
  { l: 'Khung Trong Khung (Framing)', p: 'frame within a frame composition, layered depth' }
]);

export const BACKGROUNDS = createOptions('bg', [
  { l: 'Phố Cổ (Old Quarter)', p: 'background of busy old quarter streets, yellow walls, ancient architecture' },
  { l: 'Chợ Đêm (Night Market)', p: 'background of bustling night market, crowd, stalls lights' },
  { l: 'Vỉa Hè (Pavement)', p: 'background of worn pavement, plastic stools, street texture' },
  { l: 'Xóa Phông (Blurred)', p: 'creamy bokeh background, blurred city lights, isolated subject' }
]);

export const PROPS = createOptions('prop', [
  { l: 'Đũa Tre (Bamboo Chopsticks)', p: 'holding bamboo chopsticks, lifting food' },
  { l: 'Ly Trà Đá (Iced Tea)', p: 'glass of iced tea (Tra Da) nearby, condensation on glass' },
  { l: 'Báo Cũ (Old Newspaper)', p: 'vintage newspaper on table, retro feel' },
  { l: 'Nón Lá (Conical Hat)', p: 'Vietnamese conical hat (Non La) placed on side or worn' }
]);

export const FRAMES = createOptions('frame', [
  { l: 'Không Viền (No Frame)', p: 'full bleed image' },
  { l: 'Viền Polaroid', p: 'polaroid frame style, vintage border' },
  { l: 'Viền Phim (Film Strip)', p: 'film strip border, analog photography look' },
  { l: 'Vignette Đậm', p: 'heavy vignette, darkened corners, focus center' }
]);

export const EFFECTS = createOptions('eff', [
  { l: 'Khói Bếp (Kitchen Smoke)', p: 'cooking smoke effect, atmospheric haze, steam' },
  { l: 'Hạt Phim (Film Grain)', p: 'vintage film grain 35mm, noise texture' },
  { l: 'Ánh Sáng Rò (Light Leak)', p: 'film burn light leaks, artistic imperfections' },
  { l: 'Sắc Nét (High Sharpen)', p: 'ultra sharp details, high texture clarity' }
]);

export const LIGHTING = createOptions('light', [
  { l: 'Tự Nhiên (Natural)', p: 'soft natural lighting, diffused daylight' },
  { l: 'Đèn Đường (Street Lamp)', p: 'yellow street lamp lighting, top-down cast' },
  { l: 'Đèn Neon (Neon Sign)', p: 'colorful neon sign lighting, cyber vibes' },
  { l: 'Rembrandt', p: 'dramatic Rembrandt lighting, chiaroscuro contrast' }
]);

export const COLOR_GRADING = createOptions('col', [
  { l: 'Vintage 1990s', p: 'vintage 1990s color grade, faded film look, warm tones' },
  { l: 'Vibrant Food', p: 'high saturation, vibrant food colors, appetizing popping colors' },
  { l: 'Moody Dark', p: 'moody dark tones, desaturated greens, high contrast' },
  { l: 'Pastel Dream', p: 'soft pastel colors, dreamy look, low contrast' }
]);

export const CAMERA_ANGLES = createOptions('cam', [
  { l: 'Ngang Tầm Mắt (Eye Level)', p: 'eye-level shot, intimate connection' },
  { l: 'Góc Cao (High Angle)', p: 'high angle shot, looking down at food' },
  { l: 'Góc Thấp (Low Angle)', p: 'low angle shot, looking up, heroic food' },
  { l: 'Góc Nghiêng (Dutch)', p: 'dutch angle, dynamic energy, diagonal horizon' }
]);
