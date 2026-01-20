import { createI18n } from 'vue-i18n';

const messages = {
  // --- 中文文案 ---
  zh: {
    nav: {
      hero: '首页',
      product: '核心功能',
      pricing: '价格方案',
      contact: '联系我们',
      lang: 'English'
    },
    hero: {
      tag: 'Studio v1.0 现已上线',
      title: '数字化物流',
      titleAccent: '让货运更简单',
      subtitle: '专为小微货代打造的数字化门户。对接 DHL、FedEx、UPS，支持客户独立下单、自助查件与自动开票。',
      btnMain: '免费创建平台',
      btnSecondary: '功能演示'
    },
    product: {
      title: '核心功能',
      subtitle: '不仅是工具，更是您的品牌门户',
      f1: { 
        t: '多承运商对接', 
        d: '原生支持 DHL、UPS、FedEx API，实时获取报价，一键生成转单号。' 
      },
      f2: { 
        t: '专属下单门户', 
        d: '您的客户拥有独立登录入口，支持在线下单、运费充值与账单对账。' 
      },
      f3: { 
        t: '自动查件系统', 
        d: '提供品牌查件网站，物流轨迹实时推送，减少 80% 的人工客服压力。' 
      },
      f4: { 
        t: '智能单据管理', 
        d: '自动生成 Invoice 和报关单据，支持自定义模板，财务报表一目了然。' 
      }
    },
    pricing: {
      title: '透明的价格方案',
      subtitle: '助力初创工作室到大型货代团队的转型',
      free: {
        name: '基础版',
        price: '0',
        desc: '适合初创个人工作室',
        features: ['每月 50 单量', '基础轨迹追踪', '标准 Invoice 模版', '社区支持']
      },
      pro: {
        name: '专业版',
        price: '499',
        desc: '全功能赋能货代品牌',
        features: ['API 实时对接', '无限单量/客户', '自定义查件域名', '财务对账系统', '1对1专属顾问']
      },
      btn: '立即开启'
    },
    contact: {
      title: '现在就开始您的品牌升级',
      subtitle: '扫码添加技术顾问，即刻获取您的专属演示账号。',
      wechat: '技术支持微信',
      email: '商务合作邮箱'
    }
  },

  // --- 英文文案 ---
  en: {
    nav: {
      hero: 'Home',
      product: 'Solutions',
      pricing: 'Pricing',
      contact: 'Contact',
      lang: '中文'
    },
    hero: {
      tag: 'Logistics SaaS v1.0',
      title: 'Digital Logistics',
      titleAccent: 'Shipping Made Simple',
      subtitle: 'Empower your forwarding business with a white-label portal. Integrated with DHL, FedEx, and UPS for seamless booking and tracking.',
      btnMain: 'Launch Platform',
      btnSecondary: 'Live Demo'
    },
    product: {
      title: 'Core Features',
      subtitle: 'Build your own digital ecosystem',
      f1: { 
        t: 'Carrier Integration', 
        d: 'Native API support for DHL/UPS/FedEx. Fetch real-time rates and labels instantly.' 
      },
      f2: { 
        t: 'Client Portal', 
        d: 'Allow clients to book, top-up, and manage shipments under YOUR brand.' 
      },
      f3: { 
        t: 'Branded Tracking', 
        d: 'Independent tracking site with auto-updates to reduce support workload.' 
      },
      f4: { 
        t: 'Document Automation', 
        d: 'Auto-generate Invoices and customs forms with professional templates.' 
      }
    },
    pricing: {
      title: 'Flexible Pricing',
      subtitle: 'Scale your business with the right plan',
      free: {
        name: 'Starter',
        price: '0',
        desc: 'For small personal studios',
        features: ['50 Shipments/Mo', 'Basic Tracking', 'Standard Invoicing', 'Community Support']
      },
      pro: {
        name: 'Professional',
        price: '69',
        desc: 'Full power for growing brands',
        features: ['Full Carrier API', 'Unlimited Shipments', 'Custom Tracking Domain', 'Finance System', '1-on-1 Support']
      },
      btn: 'Get Started'
    },
    contact: {
      title: 'Upgrade Your Business Today',
      subtitle: 'Scan QR code to connect with our advisor and get your demo account.',
      wechat: 'WeChat Support',
      email: 'Email Us'
    }
  }
};

const i18n = createI18n({
  legacy: false, // 必须为 false 才能在 Vue 3 中使用 Composition API
  locale: 'zh',  // 默认语言
  messages,
});

export default i18n;