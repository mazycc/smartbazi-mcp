export interface BirthCity {
  id: string;
  nameEn: string;
  nameZhTw: string;
  nameJa: string;
  regionEn: string;
  regionZhTw: string;
  regionJa: string;
  longitude: number;
  utcOffset: number;
  ianaTimeZone: string;
}

export const BIRTH_CITIES: BirthCity[] = [
  // Japan (Full major regional longitude coverage from Sapporo 141.3°E to Naha 127.7°E)
  { id: "tokyo", nameEn: "Tokyo", nameZhTw: "東京", nameJa: "東京", regionEn: "Japan", regionZhTw: "日本", regionJa: "関東", longitude: 139.6917, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "osaka", nameEn: "Osaka", nameZhTw: "大阪", nameJa: "大阪", regionEn: "Japan", regionZhTw: "日本", regionJa: "関西", longitude: 135.5023, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "nagoya", nameEn: "Nagoya", nameZhTw: "名古屋", nameJa: "名古屋", regionEn: "Japan", regionZhTw: "日本", regionJa: "中部", longitude: 136.9066, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "kyoto", nameEn: "Kyoto", nameZhTw: "京都", nameJa: "京都", regionEn: "Japan", regionZhTw: "日本", regionJa: "関西", longitude: 135.7681, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "fukuoka", nameEn: "Fukuoka", nameZhTw: "福岡", nameJa: "福岡", regionEn: "Japan", regionZhTw: "日本", regionJa: "九州", longitude: 130.4017, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "sapporo", nameEn: "Sapporo", nameZhTw: "札幌", nameJa: "札幌", regionEn: "Japan", regionZhTw: "日本", regionJa: "北海道", longitude: 141.3545, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "sendai", nameEn: "Sendai", nameZhTw: "仙台", nameJa: "仙台", regionEn: "Japan", regionZhTw: "日本", regionJa: "東北", longitude: 140.8694, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "naha", nameEn: "Naha (Okinawa)", nameZhTw: "那霸（沖繩）", nameJa: "那覇（沖縄）", regionEn: "Japan", regionZhTw: "日本", regionJa: "沖縄", longitude: 127.6792, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },

  // Taiwan
  { id: "taipei", nameEn: "Taipei", nameZhTw: "台北", nameJa: "台北", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 121.5654, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "new-taipei", nameEn: "New Taipei", nameZhTw: "新北", nameJa: "新北", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 121.4628, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "taoyuan", nameEn: "Taoyuan", nameZhTw: "桃園", nameJa: "桃園", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 121.301, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "hsinchu", nameEn: "Hsinchu", nameZhTw: "新竹", nameJa: "新竹", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 120.9675, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "taichung", nameEn: "Taichung", nameZhTw: "台中", nameJa: "台中", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 120.6736, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "tainan", nameEn: "Tainan", nameZhTw: "台南", nameJa: "台南", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 120.227, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "kaohsiung", nameEn: "Kaohsiung", nameZhTw: "高雄", nameJa: "高雄", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 120.3014, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "hualien", nameEn: "Hualien", nameZhTw: "花蓮", nameJa: "花蓮", regionEn: "Taiwan", regionZhTw: "台灣", regionJa: "台湾", longitude: 121.6015, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },

  // Hong Kong, Macau, Singapore, Malaysia, Korea
  { id: "hong-kong", nameEn: "Hong Kong", nameZhTw: "香港", nameJa: "香港", regionEn: "Hong Kong", regionZhTw: "香港", regionJa: "香港", longitude: 114.1694, utcOffset: 8, ianaTimeZone: "Asia/Hong_Kong" },
  { id: "macau", nameEn: "Macau", nameZhTw: "澳門", nameJa: "マカオ", regionEn: "Macau", regionZhTw: "澳門", regionJa: "マカオ", longitude: 113.5439, utcOffset: 8, ianaTimeZone: "Asia/Macau" },
  { id: "singapore", nameEn: "Singapore", nameZhTw: "新加坡", nameJa: "シンガポール", regionEn: "Singapore", regionZhTw: "新加坡", regionJa: "シンガポール", longitude: 103.8198, utcOffset: 8, ianaTimeZone: "Asia/Singapore" },
  { id: "kuala-lumpur", nameEn: "Kuala Lumpur", nameZhTw: "吉隆坡", nameJa: "クアラルンプール", regionEn: "Malaysia", regionZhTw: "馬來西亞", regionJa: "マレーシア", longitude: 101.6869, utcOffset: 8, ianaTimeZone: "Asia/Kuala_Lumpur" },
  { id: "seoul", nameEn: "Seoul", nameZhTw: "首爾", nameJa: "ソウル", regionEn: "South Korea", regionZhTw: "韓國", regionJa: "韓国", longitude: 126.978, utcOffset: 9, ianaTimeZone: "Asia/Seoul" },

  // United States
  { id: "new-york", nameEn: "New York", nameZhTw: "紐約", nameJa: "ニューヨーク", regionEn: "USA (NY)", regionZhTw: "美國紐約", regionJa: "米国NY", longitude: -74.006, utcOffset: -5, ianaTimeZone: "America/New_York" },
  { id: "los-angeles", nameEn: "Los Angeles", nameZhTw: "洛杉磯", nameJa: "ロサンゼルス", regionEn: "USA (CA)", regionZhTw: "美國加州", regionJa: "米国CA", longitude: -118.2437, utcOffset: -8, ianaTimeZone: "America/Los_Angeles" },
  { id: "san-francisco", nameEn: "San Francisco", nameZhTw: "舊金山", nameJa: "サンフランシスコ", regionEn: "USA (CA)", regionZhTw: "美國加州", regionJa: "米国CA", longitude: -122.4194, utcOffset: -8, ianaTimeZone: "America/Los_Angeles" },
  { id: "chicago", nameEn: "Chicago", nameZhTw: "芝加哥", nameJa: "シカゴ", regionEn: "USA (IL)", regionZhTw: "美國伊州", regionJa: "米国IL", longitude: -87.6298, utcOffset: -6, ianaTimeZone: "America/Chicago" },
  { id: "seattle", nameEn: "Seattle", nameZhTw: "西雅圖", nameJa: "シアトル", regionEn: "USA (WA)", regionZhTw: "美國華州", regionJa: "米国WA", longitude: -122.3321, utcOffset: -8, ianaTimeZone: "America/Los_Angeles" },
  { id: "houston", nameEn: "Houston", nameZhTw: "休士頓", nameJa: "ヒューストン", regionEn: "USA (TX)", regionZhTw: "美國德州", regionJa: "米国TX", longitude: -95.3698, utcOffset: -6, ianaTimeZone: "America/Chicago" },
  { id: "boston", nameEn: "Boston", nameZhTw: "波士頓", nameJa: "ボストン", regionEn: "USA (MA)", regionZhTw: "美國麻州", regionJa: "米国MA", longitude: -71.0589, utcOffset: -5, ianaTimeZone: "America/New_York" },
  { id: "miami", nameEn: "Miami", nameZhTw: "邁阿密", nameJa: "マイアミ", regionEn: "USA (FL)", regionZhTw: "美國佛州", regionJa: "米国FL", longitude: -80.1918, utcOffset: -5, ianaTimeZone: "America/New_York" },
  { id: "honolulu", nameEn: "Honolulu", nameZhTw: "檀香山", nameJa: "ホノルル", regionEn: "USA (HI)", regionZhTw: "美國夏威夷", regionJa: "米国ハワイ", longitude: -157.8583, utcOffset: -10, ianaTimeZone: "Pacific/Honolulu" },

  // Canada, UK, Europe, Oceania
  { id: "toronto", nameEn: "Toronto", nameZhTw: "多倫多", nameJa: "トロント", regionEn: "Canada", regionZhTw: "加拿大", regionJa: "カナダ", longitude: -79.3832, utcOffset: -5, ianaTimeZone: "America/Toronto" },
  { id: "vancouver", nameEn: "Vancouver", nameZhTw: "溫哥華", nameJa: "バンクーバー", regionEn: "Canada", regionZhTw: "加拿大", regionJa: "カナダ", longitude: -123.1207, utcOffset: -8, ianaTimeZone: "America/Vancouver" },
  { id: "london", nameEn: "London", nameZhTw: "倫敦", nameJa: "ロンドン", regionEn: "UK", regionZhTw: "英國", regionJa: "英国", longitude: -0.1276, utcOffset: 0, ianaTimeZone: "Europe/London" },
  { id: "paris", nameEn: "Paris", nameZhTw: "巴黎", nameJa: "パリ", regionEn: "France", regionZhTw: "法國", regionJa: "フランス", longitude: 2.3522, utcOffset: 1, ianaTimeZone: "Europe/Paris" },
  { id: "berlin", nameEn: "Berlin", nameZhTw: "柏林", nameJa: "ベルリン", regionEn: "Germany", regionZhTw: "德國", regionJa: "ドイツ", longitude: 13.405, utcOffset: 1, ianaTimeZone: "Europe/Berlin" },
  { id: "sydney", nameEn: "Sydney", nameZhTw: "雪梨", nameJa: "シドニー", regionEn: "Australia", regionZhTw: "澳洲", regionJa: "豪州", longitude: 151.2093, utcOffset: 10, ianaTimeZone: "Australia/Sydney" },
  { id: "melbourne", nameEn: "Melbourne", nameZhTw: "墨爾本", nameJa: "メルボルン", regionEn: "Australia", regionZhTw: "澳洲", regionJa: "豪州", longitude: 144.9631, utcOffset: 10, ianaTimeZone: "Australia/Melbourne" },
  { id: "auckland", nameEn: "Auckland", nameZhTw: "奧克蘭", nameJa: "オークランド", regionEn: "New Zealand", regionZhTw: "紐西蘭", regionJa: "NZ", longitude: 174.7633, utcOffset: 12, ianaTimeZone: "Pacific/Auckland" },

  // China
  { id: "beijing", nameEn: "Beijing", nameZhTw: "北京", nameJa: "北京", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 116.4074, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "shanghai", nameEn: "Shanghai", nameZhTw: "上海", nameJa: "上海", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 121.4737, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "guangzhou", nameEn: "Guangzhou", nameZhTw: "廣州", nameJa: "広州", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 113.2644, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "shenzhen", nameEn: "Shenzhen", nameZhTw: "深圳", nameJa: "深セン", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 114.0579, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "chengdu", nameEn: "Chengdu", nameZhTw: "成都", nameJa: "成都", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 104.0668, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "xian", nameEn: "Xi'an", nameZhTw: "西安", nameJa: "西安", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 108.9398, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "urumqi", nameEn: "Urumqi", nameZhTw: "烏魯木齊", nameJa: "ウルムチ", regionEn: "China", regionZhTw: "中國", regionJa: "中国", longitude: 87.6168, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
];

export function findCityById(id: string): BirthCity {
  return BIRTH_CITIES.find((c) => c.id === id) ?? BIRTH_CITIES[0];
}
