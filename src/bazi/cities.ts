export interface BirthCity {
  id: string;
  nameEn: string;
  nameZhTw: string;
  regionEn: string;
  regionZhTw: string;
  longitude: number;
  /** Standard non-DST UTC offset in hours */
  utcOffset: number;
  /** IANA timezone identifier for automatic historical DST detection */
  ianaTimeZone: string;
}

export const BIRTH_CITIES: BirthCity[] = [
  // Taiwan (Priority market)
  { id: "taipei", nameEn: "Taipei", nameZhTw: "台北", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 121.5654, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "new-taipei", nameEn: "New Taipei", nameZhTw: "新北", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 121.4628, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "taoyuan", nameEn: "Taoyuan", nameZhTw: "桃園", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 121.301, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "hsinchu", nameEn: "Hsinchu", nameZhTw: "新竹", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 120.9675, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "taichung", nameEn: "Taichung", nameZhTw: "台中", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 120.6736, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "tainan", nameEn: "Tainan", nameZhTw: "台南", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 120.227, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "kaohsiung", nameEn: "Kaohsiung", nameZhTw: "高雄", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 120.3014, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },
  { id: "hualien", nameEn: "Hualien", nameZhTw: "花蓮", regionEn: "Taiwan", regionZhTw: "台灣", longitude: 121.6015, utcOffset: 8, ianaTimeZone: "Asia/Taipei" },

  // Hong Kong, Macau, Singapore, Malaysia
  { id: "hong-kong", nameEn: "Hong Kong", nameZhTw: "香港", regionEn: "Hong Kong", regionZhTw: "香港", longitude: 114.1694, utcOffset: 8, ianaTimeZone: "Asia/Hong_Kong" },
  { id: "macau", nameEn: "Macau", nameZhTw: "澳門", regionEn: "Macau", regionZhTw: "澳門", longitude: 113.5439, utcOffset: 8, ianaTimeZone: "Asia/Macau" },
  { id: "singapore", nameEn: "Singapore", nameZhTw: "新加坡", regionEn: "Singapore", regionZhTw: "新加坡", longitude: 103.8198, utcOffset: 8, ianaTimeZone: "Asia/Singapore" },
  { id: "kuala-lumpur", nameEn: "Kuala Lumpur", nameZhTw: "吉隆坡", regionEn: "Malaysia", regionZhTw: "馬來西亞", longitude: 101.6869, utcOffset: 8, ianaTimeZone: "Asia/Kuala_Lumpur" },

  // United States (region labels avoid fixed EST/PST since DST varies by historical date)
  { id: "new-york", nameEn: "New York", nameZhTw: "紐約", regionEn: "USA (NY)", regionZhTw: "美國紐約", longitude: -74.006, utcOffset: -5, ianaTimeZone: "America/New_York" },
  { id: "los-angeles", nameEn: "Los Angeles", nameZhTw: "洛杉磯", regionEn: "USA (CA)", regionZhTw: "美國加州", longitude: -118.2437, utcOffset: -8, ianaTimeZone: "America/Los_Angeles" },
  { id: "san-francisco", nameEn: "San Francisco", nameZhTw: "舊金山", regionEn: "USA (CA)", regionZhTw: "美國加州", longitude: -122.4194, utcOffset: -8, ianaTimeZone: "America/Los_Angeles" },
  { id: "chicago", nameEn: "Chicago", nameZhTw: "芝加哥", regionEn: "USA (IL)", regionZhTw: "美國伊州", longitude: -87.6298, utcOffset: -6, ianaTimeZone: "America/Chicago" },
  { id: "seattle", nameEn: "Seattle", nameZhTw: "西雅圖", regionEn: "USA (WA)", regionZhTw: "美國華州", longitude: -122.3321, utcOffset: -8, ianaTimeZone: "America/Los_Angeles" },
  { id: "houston", nameEn: "Houston", nameZhTw: "休士頓", regionEn: "USA (TX)", regionZhTw: "美國德州", longitude: -95.3698, utcOffset: -6, ianaTimeZone: "America/Chicago" },
  { id: "boston", nameEn: "Boston", nameZhTw: "波士頓", regionEn: "USA (MA)", regionZhTw: "美國麻州", longitude: -71.0589, utcOffset: -5, ianaTimeZone: "America/New_York" },
  { id: "miami", nameEn: "Miami", nameZhTw: "邁阿密", regionEn: "USA (FL)", regionZhTw: "美國佛州", longitude: -80.1918, utcOffset: -5, ianaTimeZone: "America/New_York" },
  { id: "honolulu", nameEn: "Honolulu", nameZhTw: "檀香山", regionEn: "USA (HI)", regionZhTw: "美國夏威夷", longitude: -157.8583, utcOffset: -10, ianaTimeZone: "Pacific/Honolulu" },

  // Canada, UK, Europe, Oceania
  { id: "toronto", nameEn: "Toronto", nameZhTw: "多倫多", regionEn: "Canada", regionZhTw: "加拿大", longitude: -79.3832, utcOffset: -5, ianaTimeZone: "America/Toronto" },
  { id: "vancouver", nameEn: "Vancouver", nameZhTw: "溫哥華", regionEn: "Canada", regionZhTw: "加拿大", longitude: -123.1207, utcOffset: -8, ianaTimeZone: "America/Vancouver" },
  { id: "london", nameEn: "London", nameZhTw: "倫敦", regionEn: "UK", regionZhTw: "英國", longitude: -0.1276, utcOffset: 0, ianaTimeZone: "Europe/London" },
  { id: "paris", nameEn: "Paris", nameZhTw: "巴黎", regionEn: "France", regionZhTw: "法國", longitude: 2.3522, utcOffset: 1, ianaTimeZone: "Europe/Paris" },
  { id: "berlin", nameEn: "Berlin", nameZhTw: "柏林", regionEn: "Germany", regionZhTw: "德國", longitude: 13.405, utcOffset: 1, ianaTimeZone: "Europe/Berlin" },
  { id: "sydney", nameEn: "Sydney", nameZhTw: "雪梨", regionEn: "Australia", regionZhTw: "澳洲", longitude: 151.2093, utcOffset: 10, ianaTimeZone: "Australia/Sydney" },
  { id: "melbourne", nameEn: "Melbourne", nameZhTw: "墨爾本", regionEn: "Australia", regionZhTw: "澳洲", longitude: 144.9631, utcOffset: 10, ianaTimeZone: "Australia/Melbourne" },
  { id: "auckland", nameEn: "Auckland", nameZhTw: "奧克蘭", regionEn: "New Zealand", regionZhTw: "紐西蘭", longitude: 174.7633, utcOffset: 12, ianaTimeZone: "Pacific/Auckland" },

  // East Asia (Japan, Korea, China)
  { id: "tokyo", nameEn: "Tokyo", nameZhTw: "東京", regionEn: "Japan", regionZhTw: "日本", longitude: 139.6917, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "osaka", nameEn: "Osaka", nameZhTw: "大阪", regionEn: "Japan", regionZhTw: "日本", longitude: 135.5023, utcOffset: 9, ianaTimeZone: "Asia/Tokyo" },
  { id: "seoul", nameEn: "Seoul", nameZhTw: "首爾", regionEn: "South Korea", regionZhTw: "韓國", longitude: 126.978, utcOffset: 9, ianaTimeZone: "Asia/Seoul" },
  { id: "beijing", nameEn: "Beijing", nameZhTw: "北京", regionEn: "China", regionZhTw: "中國", longitude: 116.4074, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "shanghai", nameEn: "Shanghai", nameZhTw: "上海", regionEn: "China", regionZhTw: "中國", longitude: 121.4737, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "guangzhou", nameEn: "Guangzhou", nameZhTw: "廣州", regionEn: "China", regionZhTw: "中國", longitude: 113.2644, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "shenzhen", nameEn: "Shenzhen", nameZhTw: "深圳", regionEn: "China", regionZhTw: "中國", longitude: 114.0579, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "chengdu", nameEn: "Chengdu", nameZhTw: "成都", regionEn: "China", regionZhTw: "中國", longitude: 104.0668, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "xian", nameEn: "Xi'an", nameZhTw: "西安", regionEn: "China", regionZhTw: "中國", longitude: 108.9398, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
  { id: "urumqi", nameEn: "Urumqi", nameZhTw: "烏魯木齊", regionEn: "China", regionZhTw: "中國", longitude: 87.6168, utcOffset: 8, ianaTimeZone: "Asia/Shanghai" },
];

export function findCityById(id: string): BirthCity {
  return BIRTH_CITIES.find((c) => c.id === id) ?? BIRTH_CITIES[0];
}
