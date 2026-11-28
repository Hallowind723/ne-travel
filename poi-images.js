"use strict";

const POI_IMAGES = {
  "harbin": [
    {
      "src": "assets/pois/harbin-1.webp",
      "alt": "哈尔滨冰雪大世界往届夜景",
      "caption": "哈尔滨冰雪大世界往届夜景",
      "author": "Original uploader was LiYan at zh.wikipedia",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Harbin_Ice_Festival.jpg",
      "sourceTitle": "File:Harbin Ice Festival.jpg"
    },
    {
      "src": "assets/pois/harbin-2.webp",
      "alt": "中央大街历史街区",
      "caption": "中央大街历史街区",
      "author": "N509FZ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Central_Street_at_West_13th_St_(20230721112501).jpg",
      "sourceTitle": "File:Central Street at West 13th St (20230721112501).jpg"
    },
    {
      "src": "assets/pois/harbin-3.webp",
      "alt": "圣索菲亚教堂建筑细节",
      "caption": "圣索菲亚教堂建筑细节",
      "author": "Steve Zhang",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E5%9C%A3%E7%B4%A2%E8%8F%B2%E4%BA%9A%E6%95%99%E5%A0%82%E4%BE%A7%E9%9D%A2%E4%BB%B0%E8%A7%86%E5%9B%BE.jpg",
      "sourceTitle": "File:哈尔滨圣索菲亚教堂侧面仰视图.jpg"
    }
  ],
  "ice-world": [
    {
      "src": "assets/pois/ice-world-1.webp",
      "alt": "冰雪大世界往届冰建夜景",
      "caption": "冰雪大世界往届冰建夜景",
      "author": "Original uploader was LiYan at zh.wikipedia",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Harbin_Ice_Festival.jpg",
      "sourceTitle": "File:Harbin Ice Festival.jpg"
    },
    {
      "src": "assets/pois/ice-world-2.webp",
      "alt": "冰建灯光与雕刻细节",
      "caption": "冰建灯光与雕刻细节",
      "author": "李吉秋",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E7%AC%AC%E5%8D%81%E4%B8%80%E5%B1%8A%E5%93%88%E5%B0%94%E6%BB%A8%E6%B0%B7%E9%9B%AA%E5%A4%A7%E4%B8%96%E7%95%8C_Ice_Snow_World_IMG_0045.JPG",
      "sourceTitle": "File:第十一届哈尔滨氷雪大世界 Ice Snow World IMG 0045.JPG"
    },
    {
      "src": "assets/pois/ice-world-3.webp",
      "alt": "往届园区入口夜景",
      "caption": "往届园区入口夜景",
      "author": "李吉秋",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E7%AC%AC%E5%8D%81%E4%B8%80%E5%B1%8A%E5%93%88%E5%B0%94%E6%BB%A8%E5%86%B0%E9%9B%AA%E5%A4%A7%E4%B8%96%E7%95%8C%E3%80%81The_Eleventh_Harbin_Ice_Snow_World%E3%80%81IMG_0027.JPG",
      "sourceTitle": "File:第十一届哈尔滨冰雪大世界、The Eleventh Harbin Ice Snow World、IMG 0027.JPG"
    }
  ],
  "sun-island": [
    {
      "src": "assets/pois/sun-island-1.webp",
      "alt": "太阳岛雪博会大型雪雕",
      "caption": "太阳岛雪博会大型雪雕",
      "author": "Caliva",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2011_Harbin_Sun_Island_International_Snow_Sculpture_EXPO_10.JPG",
      "sourceTitle": "File:2011 Harbin Sun Island International Snow Sculpture EXPO 10.JPG"
    },
    {
      "src": "assets/pois/sun-island-2.webp",
      "alt": "雪雕立面与纹理",
      "caption": "雪雕立面与纹理",
      "author": "Caliva",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2011_Harbin_Sun_Island_International_Snow_Sculpture_EXPO_08.JPG",
      "sourceTitle": "File:2011 Harbin Sun Island International Snow Sculpture EXPO 08.JPG"
    },
    {
      "src": "assets/pois/sun-island-3.webp",
      "alt": "林木间的雪雕景观",
      "caption": "林木间的雪雕景观",
      "author": "Caliva",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:2011_Harbin_Sun_Island_International_Snow_Sculpture_EXPO_16.JPG",
      "sourceTitle": "File:2011 Harbin Sun Island International Snow Sculpture EXPO 16.JPG"
    }
  ],
  "central-street": [
    {
      "src": "assets/pois/central-street-1.webp",
      "alt": "中央大街建筑与步行空间",
      "caption": "中央大街建筑与步行空间",
      "author": "N509FZ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Central_Street_at_West_13th_St_(20230721112501).jpg",
      "sourceTitle": "File:Central Street at West 13th St (20230721112501).jpg"
    },
    {
      "src": "assets/pois/central-street-2.webp",
      "alt": "中央大街沿街立面",
      "caption": "中央大街沿街立面",
      "author": "N509FZ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Central_Street_at_West_9th_St_(20230721112914).jpg",
      "sourceTitle": "File:Central Street at West 9th St (20230721112914).jpg"
    },
    {
      "src": "assets/pois/central-street-3.webp",
      "alt": "中央大街历史入口标识",
      "caption": "中央大街历史入口标识",
      "author": "Sharon Hahn Darlin",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Harbin_Central_Street_20130524_(8853379083).jpg",
      "sourceTitle": "File:Harbin Central Street 20130524 (8853379083).jpg"
    }
  ],
  "sophia": [
    {
      "src": "assets/pois/sophia-1.webp",
      "alt": "圣索菲亚教堂穹顶与砖石立面",
      "caption": "圣索菲亚教堂穹顶与砖石立面",
      "author": "Steve Zhang",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E5%9C%A3%E7%B4%A2%E8%8F%B2%E4%BA%9A%E6%95%99%E5%A0%82%E4%BE%A7%E9%9D%A2%E4%BB%B0%E8%A7%86%E5%9B%BE.jpg",
      "sourceTitle": "File:哈尔滨圣索菲亚教堂侧面仰视图.jpg"
    },
    {
      "src": "assets/pois/sophia-2.webp",
      "alt": "圣索菲亚教堂建筑细部",
      "caption": "圣索菲亚教堂建筑细部",
      "author": "Arplane",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%9C%A3%E7%B4%A2%E8%8F%B2%E4%BA%9A%E6%95%99%E5%A0%82_(%E5%93%88%E5%B0%94%E6%BB%A8)_2025%E5%B9%B42%E6%9C%88.jpg",
      "sourceTitle": "File:圣索菲亚教堂 (哈尔滨) 2025年2月.jpg"
    },
    {
      "src": "assets/pois/sophia-3.webp",
      "alt": "冬季积雪中的圣索菲亚教堂",
      "caption": "冬季积雪中的圣索菲亚教堂",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E5%9C%A3%E7%B4%A2%E8%8F%B2%E4%BA%9A%E6%95%99%E5%A0%82,_2010-01-10_02.jpg",
      "sourceTitle": "File:哈尔滨圣索菲亚教堂, 2010-01-10 02.jpg"
    }
  ],
  "flood-monument": [
    {
      "src": "assets/pois/flood-monument-1.webp",
      "alt": "防洪纪念塔塔身与雕塑",
      "caption": "防洪纪念塔塔身与雕塑",
      "author": "EditQ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flood_monument,_Harbin_1.jpg",
      "sourceTitle": "File:Flood monument, Harbin 1.jpg"
    },
    {
      "src": "assets/pois/flood-monument-2.webp",
      "alt": "纪念塔回廊夜景",
      "caption": "纪念塔回廊夜景",
      "author": "EditQ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flood_monument,_Harbin_6.jpg",
      "sourceTitle": "File:Flood monument, Harbin 6.jpg"
    },
    {
      "src": "assets/pois/flood-monument-3.webp",
      "alt": "防洪纪念塔夜间全景",
      "caption": "防洪纪念塔夜间全景",
      "author": "EditQ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flood_monument,_Harbin_3.jpg",
      "sourceTitle": "File:Flood monument, Harbin 3.jpg"
    }
  ],
  "chinese-baroque": [
    {
      "src": "assets/pois/chinese-baroque-1.webp",
      "alt": "中华巴洛克街区夜间店铺与立面",
      "caption": "中华巴洛克街区夜间店铺与立面",
      "author": "Mmuayy13",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chinese_Baroque_Street_Harbin.jpg",
      "sourceTitle": "File:Chinese Baroque Street Harbin.jpg"
    },
    {
      "src": "assets/pois/chinese-baroque-2.webp",
      "alt": "街区往届冬季冰建活动",
      "caption": "街区往届冬季冰建活动",
      "author": "Jimmy Rivera",
      "license": "Public domain",
      "licenseUrl": "",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Estrellas-185.jpg",
      "sourceTitle": "File:5 Estrellas-185.jpg"
    }
  ],
  "harbin-museum": [],
  "songhua": [
    {
      "src": "assets/pois/songhua-1.webp",
      "alt": "冬季松花江封冻景观",
      "caption": "冬季松花江封冻景观",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E6%9D%BE%E8%8A%B1%E6%B1%9F%E8%BD%AE%E6%B8%A1%E7%A0%81%E5%A4%B4%E5%86%AC%E6%B3%B3%E5%9C%BA%E5%9C%B0_-_panoramio.jpg",
      "sourceTitle": "File:哈尔滨松花江轮渡码头冬泳场地 - panoramio.jpg"
    },
    {
      "src": "assets/pois/songhua-2.webp",
      "alt": "江岸建筑与冬季江面",
      "caption": "江岸建筑与冬季江面",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E6%9D%BE%E8%8A%B1%E6%B1%9F%E8%BD%AE%E6%B8%A1%E7%A0%81%E5%A4%B4%E5%86%AC%E6%B3%B3%E5%9C%BA%E5%9C%B0_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961.jpg",
      "sourceTitle": "File:哈尔滨松花江轮渡码头冬泳场地 - panoramio - 江上清风1961.jpg"
    },
    {
      "src": "assets/pois/songhua-3.webp",
      "alt": "松花江冬季冰块与岸线",
      "caption": "松花江冬季冰块与岸线",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E6%9D%BE%E8%8A%B1%E6%B1%9F%E8%BD%AE%E6%B8%A1%E7%A0%81%E5%A4%B4%E5%86%AC%E6%B3%B3%E5%9C%BA%E5%9C%B0_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(2).jpg",
      "sourceTitle": "File:哈尔滨松花江轮渡码头冬泳场地 - panoramio - 江上清风1961 (2).jpg"
    }
  ],
  "volga": [
    {
      "src": "assets/pois/volga-1.webp",
      "alt": "伏尔加庄园俄式木构建筑",
      "caption": "伏尔加庄园俄式木构建筑",
      "author": "Hehua",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E5%9C%A3%E5%B0%BC%E5%8F%A4%E6%8B%89%E6%95%99%E5%A0%82_%E4%BC%8F%E5%B0%94%E5%8A%A0%E5%BA%84%E5%9B%AD_20240519.jpg",
      "sourceTitle": "File:哈尔滨圣尼古拉教堂 伏尔加庄园 20240519.jpg"
    },
    {
      "src": "assets/pois/volga-2.webp",
      "alt": "庄园建筑屋顶与装饰细节",
      "caption": "庄园建筑屋顶与装饰细节",
      "author": "Housl",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E4%BC%8F%E5%B0%94%E5%8A%A0%E5%BA%84%E5%9B%AD%E4%B8%AD%E7%9A%84%E5%9C%A3%E2%80%A2%E5%B0%BC%E5%8F%A4%E6%8B%89%E5%A4%A7%E6%95%99%E5%A0%82.jpg",
      "sourceTitle": "File:哈尔滨伏尔加庄园中的圣•尼古拉大教堂.jpg"
    }
  ],
  "hongzhuan": [],
  "yabuli": [
    {
      "src": "assets/pois/yabuli-1.webp",
      "alt": "亚布力阳光度假村雪道全景",
      "caption": "亚布力阳光度假村雪道全景",
      "author": "Ski China",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sun_Mountain_Yabuli.jpg",
      "sourceTitle": "File:Sun Mountain Yabuli.jpg"
    },
    {
      "src": "assets/pois/yabuli-2.webp",
      "alt": "索道视角下的亚布力山地",
      "caption": "索道视角下的亚布力山地",
      "author": "Cameraton Cleric",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yabuli_Ski_Resort.jpg",
      "sourceTitle": "File:Yabuli Ski Resort.jpg"
    },
    {
      "src": "assets/pois/yabuli-3.webp",
      "alt": "亚布力冬季雪林",
      "caption": "亚布力冬季雪林",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E5%B8%83%E5%8A%9B%E9%A3%8E%E5%85%89_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(8).jpg",
      "sourceTitle": "File:亚布力风光 - panoramio - 江上清风1961 (8).jpg"
    }
  ],
  "yabuli-sun": [
    {
      "src": "assets/pois/yabuli-sun-1.webp",
      "alt": "阳光度假村雪道与山体",
      "caption": "阳光度假村雪道与山体",
      "author": "Ski China",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sun_Mountain_Yabuli.jpg",
      "sourceTitle": "File:Sun Mountain Yabuli.jpg"
    },
    {
      "src": "assets/pois/yabuli-sun-2.webp",
      "alt": "亚布力度假区索道景观",
      "caption": "亚布力度假区索道景观",
      "author": "Cameraton Cleric",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yabuli_Ski_Resort.jpg",
      "sourceTitle": "File:Yabuli Ski Resort.jpg"
    },
    {
      "src": "assets/pois/yabuli-sun-3.webp",
      "alt": "度假区周边冬季雪林",
      "caption": "度假区周边冬季雪林",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E5%B8%83%E5%8A%9B%E9%A3%8E%E5%85%89_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(8).jpg",
      "sourceTitle": "File:亚布力风光 - panoramio - 江上清风1961 (8).jpg"
    }
  ],
  "snow-town": [
    {
      "src": "assets/pois/snow-town-1.webp",
      "alt": "中国雪乡清晨村落厚雪",
      "caption": "中国雪乡清晨村落厚雪",
      "author": "Chen Wu",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morning_in_China_Snow_Town.jpg",
      "sourceTitle": "File:Morning in China Snow Town.jpg"
    },
    {
      "src": "assets/pois/snow-town-2.webp",
      "alt": "雪乡入口与冬季林木",
      "caption": "雪乡入口与冬季林木",
      "author": "江上清风1961",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%9B%AA%E4%B9%A1%E9%A3%8E%E5%85%89-%E4%B8%AD%E5%9B%BD%E9%9B%AA%E4%B9%A1%E6%A0%87%E5%BF%97%E5%B7%A8%E7%9F%B3_-_panoramio.jpg",
      "sourceTitle": "File:雪乡风光-中国雪乡标志巨石 - panoramio.jpg"
    },
    {
      "src": "assets/pois/snow-town-3.webp",
      "alt": "雪乡夜间街道与灯光",
      "caption": "雪乡夜间街道与灯光",
      "author": "EditQ",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xuexiang_11.jpg",
      "sourceTitle": "File:Xuexiang 11.jpg"
    }
  ],
  "xueyun-street": [
    {
      "src": "assets/pois/xueyun-street-1.webp",
      "alt": "雪韵大街周边夜间商业街区",
      "caption": "雪韵大街周边夜间商业街区",
      "author": "EditQ",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xuexiang_11.jpg",
      "sourceTitle": "File:Xuexiang 11.jpg"
    },
    {
      "src": "assets/pois/xueyun-street-2.webp",
      "alt": "雪乡主街周边村落晨景",
      "caption": "雪乡主街周边村落晨景",
      "author": "Chen Wu",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morning_in_China_Snow_Town.jpg",
      "sourceTitle": "File:Morning in China Snow Town.jpg"
    }
  ],
  "jingpo-lake": [
    {
      "src": "assets/pois/jingpo-lake-1.webp",
      "alt": "镜泊湖开阔湖面与湖岸",
      "caption": "镜泊湖开阔湖面与湖岸",
      "author": "xue siyang (df45086)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%8D%97%E6%B9%96%E5%A4%B4%E7%9A%84%E9%95%9C%E6%B3%8A%E6%B9%96_-_panoramio.jpg",
      "sourceTitle": "File:南湖头的镜泊湖 - panoramio.jpg"
    },
    {
      "src": "assets/pois/jingpo-lake-2.webp",
      "alt": "镜泊湖区域山水景观",
      "caption": "镜泊湖区域山水景观",
      "author": "Tlrmq",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jingpo_Lake_Maogong_Mountain.JPG",
      "sourceTitle": "File:Jingpo Lake Maogong Mountain.JPG"
    },
    {
      "src": "assets/pois/jingpo-lake-3.webp",
      "alt": "镜泊湖区域水上交通与桥梁",
      "caption": "镜泊湖区域水上交通与桥梁",
      "author": "xue siyang (df45086)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%95%9C%E6%B3%8A%E6%B9%96%E5%8D%97%E6%B9%96%E5%A4%B4%E7%A0%81%E5%A4%B4_-_panoramio.jpg",
      "sourceTitle": "File:镜泊湖南湖头码头 - panoramio.jpg"
    }
  ],
  "diaoshuilou": [
    {
      "src": "assets/pois/diaoshuilou-1.webp",
      "alt": "吊水楼瀑布全景",
      "caption": "吊水楼瀑布全景",
      "author": "lienyuan lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Diaoshuilou_Waterfall_%E5%90%8A%E6%B0%B4%E6%A8%93%E7%80%91%E5%B8%83_-_panoramio.jpg",
      "sourceTitle": "File:Diaoshuilou Waterfall 吊水樓瀑布 - panoramio.jpg"
    },
    {
      "src": "assets/pois/diaoshuilou-2.webp",
      "alt": "瀑布与熔岩台地边缘",
      "caption": "瀑布与熔岩台地边缘",
      "author": "CRCHF",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:DiuSeoiLau_Waterfall.JPG",
      "sourceTitle": "File:DiuSeoiLau Waterfall.JPG"
    },
    {
      "src": "assets/pois/diaoshuilou-3.webp",
      "alt": "吊水楼瀑布水流与峡谷",
      "caption": "吊水楼瀑布水流与峡谷",
      "author": "lienyuan lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%90%8A%E6%B0%B4%E6%A8%93%E7%80%91%E5%B8%83_Diaoshuilou_Waterfall_-_panoramio.jpg",
      "sourceTitle": "File:吊水樓瀑布 Diaoshuilou Waterfall - panoramio.jpg"
    }
  ],
  "mudanjiang": [
    {
      "src": "assets/pois/mudanjiang-1.webp",
      "alt": "牡丹江城市天际线",
      "caption": "牡丹江城市天际线",
      "author": "Bobby Lee at Chinese Wikipedia",
      "license": "Public domain",
      "licenseUrl": "",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mdj-cbd.jpg",
      "sourceTitle": "File:Mdj-cbd.jpg"
    },
    {
      "src": "assets/pois/mudanjiang-2.webp",
      "alt": "牡丹江市域镜泊湖景观",
      "caption": "牡丹江市域镜泊湖景观",
      "author": "xue siyang (df45086)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%8D%97%E6%B9%96%E5%A4%B4%E7%9A%84%E9%95%9C%E6%B3%8A%E6%B9%96_-_panoramio.jpg",
      "sourceTitle": "File:南湖头的镜泊湖 - panoramio.jpg"
    },
    {
      "src": "assets/pois/mudanjiang-3.webp",
      "alt": "牡丹江市域吊水楼瀑布",
      "caption": "牡丹江市域吊水楼瀑布",
      "author": "lienyuan lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Diaoshuilou_Waterfall_%E5%90%8A%E6%B0%B4%E6%A8%93%E7%80%91%E5%B8%83_-_panoramio.jpg",
      "sourceTitle": "File:Diaoshuilou Waterfall 吊水樓瀑布 - panoramio.jpg"
    }
  ],
  "mohe": [],
  "arctic-village": [
    {
      "src": "assets/pois/arctic-village-1.webp",
      "alt": "北极村冬季雪原与村落",
      "caption": "北极村冬季雪原与村落",
      "author": "M Kwow",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Most_North_Of_China_(184511827).jpeg",
      "sourceTitle": "File:The Most North Of China (184511827).jpeg"
    },
    {
      "src": "assets/pois/arctic-village-2.webp",
      "alt": "北极村周边界江界碑",
      "caption": "北极村周边界江界碑",
      "author": "Ncysea",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:No._138-1_Boundary_Marker_at_China%E2%80%93Russia_Border.jpg",
      "sourceTitle": "File:No. 138-1 Boundary Marker at China–Russia Border.jpg"
    }
  ],
  "beihong-village": [
    {
      "src": "assets/pois/beihong-village-1.webp",
      "alt": "北红村木屋与院落",
      "caption": "北红村木屋与院落",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Farmhouse,_Beihong,_Aug_2019.jpg",
      "sourceTitle": "File:Farmhouse, Beihong, Aug 2019.jpg"
    },
    {
      "src": "assets/pois/beihong-village-2.webp",
      "alt": "北红村特色建筑",
      "caption": "北红村特色建筑",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Church-like_bar,_Beihong,_Aug_2019.jpg",
      "sourceTitle": "File:Church-like bar, Beihong, Aug 2019.jpg"
    },
    {
      "src": "assets/pois/beihong-village-3.webp",
      "alt": "北红村村路",
      "caption": "北红村村路",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Main_road_of_Beihong,_Aug_2019.jpg",
      "sourceTitle": "File:Main road of Beihong, Aug 2019.jpg"
    }
  ],
  "longjiang-bay": [
    {
      "src": "assets/pois/longjiang-bay-1.webp",
      "alt": "龙江第一湾河道大弯",
      "caption": "龙江第一湾河道大弯",
      "author": "HCCB3947",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%BE%99%E6%B1%9F%E7%AC%AC%E4%B8%80%E6%B9%BE%E5%B1%80%E9%83%A8%E5%9B%BE.jpg",
      "sourceTitle": "File:龙江第一湾局部图.jpg"
    },
    {
      "src": "assets/pois/longjiang-bay-2.webp",
      "alt": "江湾周边林地与山坡",
      "caption": "江湾周边林地与山坡",
      "author": "HCCB3947",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%BE%99%E6%B1%9F%E7%AC%AC%E4%B8%80%E6%B9%BE%E4%B8%8B%E5%B1%B1%E6%A0%88%E9%81%93.jpg",
      "sourceTitle": "File:龙江第一湾下山栈道.jpg"
    },
    {
      "src": "assets/pois/longjiang-bay-3.webp",
      "alt": "龙江第一湾景区地标",
      "caption": "龙江第一湾景区地标",
      "author": "HCCB3947",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%BE%99%E6%B1%9F%E7%AC%AC%E4%B8%80%E6%B9%BE%E5%8C%97%E5%9B%BD%E6%93%8E%E5%A4%A9%E7%9F%B3.jpg",
      "sourceTitle": "File:龙江第一湾北国擎天石.jpg"
    }
  ],
  "qiqihar": [
    {
      "src": "assets/pois/qiqihar-1.webp",
      "alt": "齐齐哈尔城市天际线",
      "caption": "齐齐哈尔城市天际线",
      "author": "Chinecruel",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%BD%90%E9%BD%90%E5%93%88%E5%B0%94%E5%9F%8E%E5%B8%82%E9%A3%8E%E5%85%89.JPG",
      "sourceTitle": "File:齐齐哈尔城市风光.JPG"
    },
    {
      "src": "assets/pois/qiqihar-2.webp",
      "alt": "齐齐哈尔扎龙湿地丹顶鹤",
      "caption": "齐齐哈尔扎龙湿地丹顶鹤",
      "author": "User Refrain on zh.wikipedia",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grus_japonensis-Zhalong.jpg",
      "sourceTitle": "File:Grus japonensis-Zhalong.jpg"
    }
  ],
  "zhalung": [
    {
      "src": "assets/pois/zhalung-1.webp",
      "alt": "扎龙湿地丹顶鹤",
      "caption": "扎龙湿地丹顶鹤",
      "author": "User Refrain on zh.wikipedia",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grus_japonensis-Zhalong.jpg",
      "sourceTitle": "File:Grus japonensis-Zhalong.jpg"
    },
    {
      "src": "assets/pois/zhalung-2.webp",
      "alt": "保护区观鹤区域",
      "caption": "保护区观鹤区域",
      "author": "Huanokinhejo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zhalong_Nature_Reserve_banner_Flying_Area.jpg",
      "sourceTitle": "File:Zhalong Nature Reserve banner Flying Area.jpg"
    },
    {
      "src": "assets/pois/zhalung-3.webp",
      "alt": "扎龙自然保护区地标",
      "caption": "扎龙自然保护区地标",
      "author": "Huanokinhejo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%22Heilongjiang_Zhalong_State_Class_Nature_Reserve%22_stele.jpg",
      "sourceTitle": "File:\"Heilongjiang Zhalong State Class Nature Reserve\" stele.jpg"
    }
  ],
  "wudalianchi": [
    {
      "src": "assets/pois/wudalianchi-1.webp",
      "alt": "五大连池熔岩地表",
      "caption": "五大连池熔岩地表",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hornito_in_Wudalianchi_1,_Aug_2019.jpg",
      "sourceTitle": "File:Hornito in Wudalianchi 1, Aug 2019.jpg"
    },
    {
      "src": "assets/pois/wudalianchi-2.webp",
      "alt": "火山岩与逐渐生长的植被",
      "caption": "火山岩与逐渐生长的植被",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Moss-covered_volcanic_rock,_Wudalianchi,_Aug_2019.jpg",
      "sourceTitle": "File:Moss-covered volcanic rock, Wudalianchi, Aug 2019.jpg"
    },
    {
      "src": "assets/pois/wudalianchi-3.webp",
      "alt": "五大连池火山地貌",
      "caption": "五大连池火山地貌",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hornito_in_Wudalianchi_2,_Aug_2019.jpg",
      "sourceTitle": "File:Hornito in Wudalianchi 2, Aug 2019.jpg"
    }
  ],
  "wenbo": [],
  "laoheishan": [
    {
      "src": "assets/pois/laoheishan-1.webp",
      "alt": "老黑山火山口全景",
      "caption": "老黑山火山口全景",
      "author": "颜邯",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panorama_of_Laohei_Volcano_Crater,_Aug_2019.jpg",
      "sourceTitle": "File:Panorama of Laohei Volcano Crater, Aug 2019.jpg"
    },
    {
      "src": "assets/pois/laoheishan-2.webp",
      "alt": "老黑山登山步道",
      "caption": "老黑山登山步道",
      "author": "George Wenn",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E4%BA%94%E5%A4%A7%E8%BF%9E%E6%B1%A0%E8%80%81%E9%BB%91%E5%B1%B1_-_panoramio.jpg",
      "sourceTitle": "File:五大连池老黑山 - panoramio.jpg"
    },
    {
      "src": "assets/pois/laoheishan-3.webp",
      "alt": "火山岩标本展示",
      "caption": "火山岩标本展示",
      "author": "Huanokinhejo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E4%BA%94%E5%A4%A7%E8%BF%9E%E6%B1%A0%E7%8E%84%E6%AD%A6%E5%B2%A9%E8%8A%B1%E5%B2%97%E5%B2%A9.jpg",
      "sourceTitle": "File:五大连池玄武岩花岗岩.jpg"
    }
  ],
  "changchun": [
    {
      "src": "assets/pois/changchun-1.webp",
      "alt": "长春城市天际线",
      "caption": "长春城市天际线",
      "author": "wanghongliu",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changchun_skyline_with_Ji_Tower_-_panoramio.jpg",
      "sourceTitle": "File:Changchun skyline with Ji Tower - panoramio.jpg"
    },
    {
      "src": "assets/pois/changchun-2.webp",
      "alt": "长春南湖冬季城市景观",
      "caption": "长春南湖冬季城市景观",
      "author": "Anaximenes",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nanhu-See_im_Nanhu-Park,_Changchun.jpg",
      "sourceTitle": "File:Nanhu-See im Nanhu-Park, Changchun.jpg"
    },
    {
      "src": "assets/pois/changchun-3.webp",
      "alt": "长春伪满皇宫旧址建筑",
      "caption": "长春伪满皇宫旧址建筑",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:25279-Changchun,_Museum_of_the_Imperial_Palace_of_Manchukuo.jpg",
      "sourceTitle": "File:25279-Changchun, Museum of the Imperial Palace of Manchukuo.jpg"
    }
  ],
  "puppet-palace": [
    {
      "src": "assets/pois/puppet-palace-1.webp",
      "alt": "伪满皇宫旧址建筑与庭院",
      "caption": "伪满皇宫旧址建筑与庭院",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:25279-Changchun,_Museum_of_the_Imperial_Palace_of_Manchukuo.jpg",
      "sourceTitle": "File:25279-Changchun, Museum of the Imperial Palace of Manchukuo.jpg"
    },
    {
      "src": "assets/pois/puppet-palace-2.webp",
      "alt": "旧址宫殿立面",
      "caption": "旧址宫殿立面",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:25238-Changchun,_Museum_of_the_Imperial_Palace_of_Manchukuo.jpg",
      "sourceTitle": "File:25238-Changchun, Museum of the Imperial Palace of Manchukuo.jpg"
    },
    {
      "src": "assets/pois/puppet-palace-3.webp",
      "alt": "勤民楼历史建筑",
      "caption": "勤民楼历史建筑",
      "author": "MChew",
      "license": "Public domain",
      "licenseUrl": "",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Manchukuo_Palace_-_Qinmin_building.jpg",
      "sourceTitle": "File:Manchukuo Palace - Qinmin building.jpg"
    }
  ],
  "changying": [
    {
      "src": "assets/pois/changying-1.webp",
      "alt": "长影旧址博物馆建筑",
      "caption": "长影旧址博物馆建筑",
      "author": "Licjar Xeymelloz",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changchun_Film_Studio_Museum_2024.jpg",
      "sourceTitle": "File:Changchun Film Studio Museum 2024.jpg"
    },
    {
      "src": "assets/pois/changying-2.webp",
      "alt": "长影厂区雕塑与旧址空间",
      "caption": "长影厂区雕塑与旧址空间",
      "author": "Francesc Fort",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changchun_Film_Studio_-_Mao_Zedong.jpg",
      "sourceTitle": "File:Changchun Film Studio - Mao Zedong.jpg"
    },
    {
      "src": "assets/pois/changying-3.webp",
      "alt": "长影早期建筑文物保护标识",
      "caption": "长影早期建筑文物保护标识",
      "author": "N509FZ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:National_cultural_heritage_stele_at_Changchun_Film_Studio_Early_Architecture_(20230722151339).jpg",
      "sourceTitle": "File:National cultural heritage stele at Changchun Film Studio Early Architecture (20230722151339).jpg"
    }
  ],
  "jilin-city": [
    {
      "src": "assets/pois/jilin-city-1.webp",
      "alt": "吉林市松花江岸与城市天际线",
      "caption": "吉林市松花江岸与城市天际线",
      "author": "H2v5o68z",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Songhua_River_in_Jilin_City_1.jpg",
      "sourceTitle": "File:Songhua River in Jilin City 1.jpg"
    },
    {
      "src": "assets/pois/jilin-city-2.webp",
      "alt": "江畔雕塑与游船",
      "caption": "江畔雕塑与游船",
      "author": "H2v5o68z",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Songhua_River_in_Jilin_City_2.jpg",
      "sourceTitle": "File:Songhua River in Jilin City 2.jpg"
    },
    {
      "src": "assets/pois/jilin-city-3.webp",
      "alt": "松花江吉林市段",
      "caption": "松花江吉林市段",
      "author": "H2v5o68z",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Songhua_River_in_Jilin_City_10.jpg",
      "sourceTitle": "File:Songhua River in Jilin City 10.jpg"
    }
  ],
  "songhua-rime": [
    {
      "src": "assets/pois/songhua-rime-1.webp",
      "alt": "吉林松花江畔雾凇",
      "caption": "吉林松花江畔雾凇",
      "author": "Jacky Lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%90%89%E6%9E%97%E9%9B%BE%E5%87%87_Frosty_Pines_in_Jilin_-_panoramio.jpg",
      "sourceTitle": "File:吉林雾凇 Frosty Pines in Jilin - panoramio.jpg"
    },
    {
      "src": "assets/pois/songhua-rime-2.webp",
      "alt": "雾凇覆盖的岸边树木",
      "caption": "雾凇覆盖的岸边树木",
      "author": "Jacky Lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%9B%BE%E5%87%87_Frosty_Pines_-_panoramio.jpg",
      "sourceTitle": "File:雾凇 Frosty Pines - panoramio.jpg"
    }
  ],
  "rime-island": [],
  "erdaobaihe": [
    {
      "src": "assets/pois/erdaobaihe-1.webp",
      "alt": "二道白河镇红松林地",
      "caption": "二道白河镇红松林地",
      "author": "lienyuan lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Red_Pine_Woods_in_Erdaobaihe_Town_%E4%BA%8C%E9%81%93%E7%99%BD%E6%B2%B3%E8%B5%A4%E6%9D%BE%E6%9E%97_-_panoramio.jpg",
      "sourceTitle": "File:Red Pine Woods in Erdaobaihe Town 二道白河赤松林 - panoramio.jpg"
    },
    {
      "src": "assets/pois/erdaobaihe-2.webp",
      "alt": "二道白河山涧景观",
      "caption": "二道白河山涧景观",
      "author": "Antigng",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%95%BF%E7%99%BD%E7%80%91%E5%B8%83%E4%B8%8B%E7%9A%84%E4%BA%8C%E9%81%93%E7%99%BD%E6%B2%B3-2017-08-25.jpg",
      "sourceTitle": "File:长白瀑布下的二道白河-2017-08-25.jpg"
    },
    {
      "src": "assets/pois/erdaobaihe-3.webp",
      "alt": "小镇周边河流水系",
      "caption": "小镇周边河流水系",
      "author": "Liuxingy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%AE%89%E5%9B%BE_%E9%95%BF%E7%99%BD%E5%B1%B1%E4%B9%8B%E9%95%BF%E7%99%BD%E7%80%91%E5%B8%83%E4%B8%8B%E7%9A%84%E4%BA%8C%E9%81%93%E7%99%BD%E6%B2%B3_06.jpg",
      "sourceTitle": "File:安图 长白山之长白瀑布下的二道白河 06.jpg"
    }
  ],
  "changbai-north": [
    {
      "src": "assets/pois/changbai-north-1.webp",
      "alt": "长白山北坡天池方向景观",
      "caption": "长白山北坡天池方向景观",
      "author": "JianWei Wen",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%95%BF%E7%99%BD%E5%B1%B1%E5%A4%A9%E6%B1%A0%EF%BC%88%E5%8C%97%E5%9D%A1%EF%BC%89.jpg",
      "sourceTitle": "File:长白山天池（北坡）.jpg"
    },
    {
      "src": "assets/pois/changbai-north-2.webp",
      "alt": "北坡长白瀑布",
      "caption": "北坡长白瀑布",
      "author": "颐园新居",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changbai_Waterfall_20130715.JPG",
      "sourceTitle": "File:Changbai Waterfall 20130715.JPG"
    },
    {
      "src": "assets/pois/changbai-north-3.webp",
      "alt": "北坡谷底森林与山地云雾",
      "caption": "北坡谷底森林与山地云雾",
      "author": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Underground_Forest_%E5%9C%B0%E4%B8%8B%E6%A3%AE%E6%9E%97_(7730733470).jpg",
      "sourceTitle": "File:Underground Forest 地下森林 (7730733470).jpg"
    }
  ],
  "changbai-tianchi": [
    {
      "src": "assets/pois/changbai-tianchi-1.webp",
      "alt": "长白山天池与火山地貌远眺",
      "caption": "长白山天池与火山地貌远眺",
      "author": "Xu Yinhua",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Heaven_Lake_-_Changbai_Mountain_(Aerial_photograph).jpg",
      "sourceTitle": "File:Heaven Lake - Changbai Mountain (Aerial photograph).jpg"
    },
    {
      "src": "assets/pois/changbai-tianchi-2.webp",
      "alt": "云雾中的天池湖面",
      "caption": "云雾中的天池湖面",
      "author": "Raki_Man",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Heaven_lake,_Changbai_-_panoramio.jpg",
      "sourceTitle": "File:Heaven lake, Changbai - panoramio.jpg"
    },
    {
      "src": "assets/pois/changbai-tianchi-3.webp",
      "alt": "天池与环立峰峦",
      "caption": "天池与环立峰峦",
      "author": "Yoshi Canopus",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changbai_Mountain-Heaven_Lake,_Looking_Toward_North_Korea.jpg",
      "sourceTitle": "File:Changbai Mountain-Heaven Lake, Looking Toward North Korea.jpg"
    }
  ],
  "changbai-waterfall": [
    {
      "src": "assets/pois/changbai-waterfall-1.webp",
      "alt": "长白瀑布与火山峡谷",
      "caption": "长白瀑布与火山峡谷",
      "author": "颐园新居",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changbai_Waterfall_20130715.JPG",
      "sourceTitle": "File:Changbai Waterfall 20130715.JPG"
    },
    {
      "src": "assets/pois/changbai-waterfall-2.webp",
      "alt": "长白瀑布近景",
      "caption": "长白瀑布近景",
      "author": "作者见 Wikimedia Commons 来源页",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changbai_chute.JPG",
      "sourceTitle": "File:Changbai chute.JPG"
    },
    {
      "src": "assets/pois/changbai-waterfall-3.webp",
      "alt": "瀑布周边山地与栈道",
      "caption": "瀑布周边山地与栈道",
      "author": "EditQ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changbai_Waterfall_5.jpg",
      "sourceTitle": "File:Changbai Waterfall 5.jpg"
    }
  ],
  "underground-forest": [
    {
      "src": "assets/pois/underground-forest-1.webp",
      "alt": "地下森林谷地与溪流",
      "caption": "地下森林谷地与溪流",
      "author": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Underground_Forest_%E5%9C%B0%E4%B8%8B%E6%A3%AE%E6%9E%97_(7730729306).jpg",
      "sourceTitle": "File:Underground Forest 地下森林 (7730729306).jpg"
    },
    {
      "src": "assets/pois/underground-forest-2.webp",
      "alt": "谷底森林云雾",
      "caption": "谷底森林云雾",
      "author": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Underground_Forest_%E5%9C%B0%E4%B8%8B%E6%A3%AE%E6%9E%97_(7730733470).jpg",
      "sourceTitle": "File:Underground Forest 地下森林 (7730733470).jpg"
    },
    {
      "src": "assets/pois/underground-forest-3.webp",
      "alt": "林下河流与植被",
      "caption": "林下河流与植被",
      "author": "Caitriana Nicholson from 北京 ~ Beijing, 中国 ~ China",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Underground_Forest_%E5%9C%B0%E4%B8%8B%E6%A3%AE%E6%9E%97_(7730727532).jpg",
      "sourceTitle": "File:Underground Forest 地下森林 (7730727532).jpg"
    }
  ],
  "changbai-hot-spring": [
    {
      "src": "assets/pois/changbai-hot-spring-1.webp",
      "alt": "长白山温泉地热地貌",
      "caption": "长白山温泉地热地貌",
      "author": "chenyingphoto",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Changbai_Hot_spring_2.jpg",
      "sourceTitle": "File:Changbai Hot spring 2.jpg"
    },
    {
      "src": "assets/pois/changbai-hot-spring-2.webp",
      "alt": "山地温泉蒸汽",
      "caption": "山地温泉蒸汽",
      "author": "Dquai",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hot_spring_in_Changbai_Mountain.jpg",
      "sourceTitle": "File:Hot spring in Changbai Mountain.jpg"
    },
    {
      "src": "assets/pois/changbai-hot-spring-3.webp",
      "alt": "温泉区周边山地",
      "caption": "温泉区周边山地",
      "author": "Dquai",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Building_of_hot_spring_in_Changbai_Mountain.jpg",
      "sourceTitle": "File:Building of hot spring in Changbai Mountain.jpg"
    }
  ],
  "changbai-resort": [],
  "shenyang": [
    {
      "src": "assets/pois/shenyang-1.webp",
      "alt": "沈阳城市天际线",
      "caption": "沈阳城市天际线",
      "author": "E2568",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skyline_of_Shenyang_3.jpg",
      "sourceTitle": "File:Skyline of Shenyang 3.jpg"
    },
    {
      "src": "assets/pois/shenyang-2.webp",
      "alt": "沈阳现代高层建筑群",
      "caption": "沈阳现代高层建筑群",
      "author": "E2568",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skyline_of_Shenyang_5.jpg",
      "sourceTitle": "File:Skyline of Shenyang 5.jpg"
    },
    {
      "src": "assets/pois/shenyang-3.webp",
      "alt": "沈阳城区全景",
      "caption": "沈阳城区全景",
      "author": "E2568",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skyline_of_Shenyang_4.jpg",
      "sourceTitle": "File:Skyline of Shenyang 4.jpg"
    }
  ],
  "shenyang-palace": [
    {
      "src": "assets/pois/shenyang-palace-1.webp",
      "alt": "沈阳故宫宫殿群俯瞰",
      "caption": "沈阳故宫宫殿群俯瞰",
      "author": "Techyan",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mukden_Palace_drone_view_5_(cropped_%26_rotated).jpg",
      "sourceTitle": "File:Mukden Palace drone view 5 (cropped & rotated).jpg"
    },
    {
      "src": "assets/pois/shenyang-palace-2.webp",
      "alt": "宫殿内部彩画与装饰",
      "caption": "宫殿内部彩画与装饰",
      "author": "Pauloleong2002",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ceiling_in_Mukden_Palace.jpg",
      "sourceTitle": "File:Ceiling in Mukden Palace.jpg"
    },
    {
      "src": "assets/pois/shenyang-palace-3.webp",
      "alt": "沈阳故宫庭院与门楼",
      "caption": "沈阳故宫庭院与门楼",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shenyang_Imperial_Palace_Museum_24445-Shenyang_(49051721048).jpg",
      "sourceTitle": "File:Shenyang Imperial Palace Museum 24445-Shenyang (49051721048).jpg"
    }
  ],
  "zhang-mansion": [
    {
      "src": "assets/pois/zhang-mansion-1.webp",
      "alt": "沈阳张学良旧居大青楼",
      "caption": "沈阳张学良旧居大青楼",
      "author": "ScareCriterion12",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%B2%88%E9%98%B3%E5%BC%A0%E6%B0%8F%E5%B8%85%E5%BA%9C%E5%A4%A7%E9%9D%92%E6%A5%BC2024.10_(1).jpg",
      "sourceTitle": "File:沈阳张氏帅府大青楼2024.10 (1).jpg"
    },
    {
      "src": "assets/pois/zhang-mansion-2.webp",
      "alt": "沈阳张学良旧居小青楼",
      "caption": "沈阳张学良旧居小青楼",
      "author": "ScareCriterion12",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%B2%88%E9%98%B3%E5%BC%A0%E6%B0%8F%E5%B8%85%E5%BA%9C%E5%B0%8F%E9%9D%92%E6%A5%BC2024.10_(1).jpg",
      "sourceTitle": "File:沈阳张氏帅府小青楼2024.10 (1).jpg"
    },
    {
      "src": "assets/pois/zhang-mansion-3.webp",
      "alt": "大青楼建筑与庭院",
      "caption": "大青楼建筑与庭院",
      "author": "ScareCriterion12",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%B2%88%E9%98%B3%E5%BC%A0%E6%B0%8F%E5%B8%85%E5%BA%9C%E5%A4%A7%E9%9D%92%E6%A5%BC2024.10_(2).jpg",
      "sourceTitle": "File:沈阳张氏帅府大青楼2024.10 (2).jpg"
    }
  ],
  "shenyang-middle-street": [
    {
      "src": "assets/pois/shenyang-middle-street-1.webp",
      "alt": "沈阳中街商业街区俯瞰",
      "caption": "沈阳中街商业街区俯瞰",
      "author": "Techyan",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zhongjie_drone_view_8.jpg",
      "sourceTitle": "File:Zhongjie drone view 8.jpg"
    },
    {
      "src": "assets/pois/shenyang-middle-street-2.webp",
      "alt": "中街路口与沿街建筑",
      "caption": "中街路口与沿街建筑",
      "author": "TurnOnTheNight",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intersection_of_Zhongjie_Street_and_Chaoyang_Street_20260331164155.jpg",
      "sourceTitle": "File:Intersection of Zhongjie Street and Chaoyang Street 20260331164155.jpg"
    },
    {
      "src": "assets/pois/shenyang-middle-street-3.webp",
      "alt": "中街步行空间",
      "caption": "中街步行空间",
      "author": "Techyan",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zhongjie_drone_view_3.jpg",
      "sourceTitle": "File:Zhongjie drone view 3.jpg"
    }
  ]
};
