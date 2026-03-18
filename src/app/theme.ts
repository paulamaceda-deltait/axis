import type { ThemeConfig } from 'antd';

export const appTheme: ThemeConfig = {
  token: {
    colorPrimary: '#0d4d4d',
    colorInfo: '#0d4d4d',
    colorLink: '#0d4d4d',
    colorPrimaryBg: '#caeee3',
    colorPrimaryBgHover: '#caeee3',
    borderRadius: 8,
    controlHeight: 40,
    fontSize: 14,
  },
  components: {
    Menu: {
      itemSelectedBg: '#caeee3',
      itemSelectedColor: '#0d4d4d',
    },
    Table: {
      headerBg: '#0d4d4d',
      headerColor: 'white',
      rowHoverBg: '#f8fafb',
      cellPaddingBlock: 14,
      cellPaddingInline: 16,
      borderColor: '#e5e7eb',
    },
    Layout: {
      siderBg: '#0d4d4d',
    },
    Checkbox: {
      colorBgContainer: 'white',
    },
    Button: {
      borderRadius: 8,
      controlHeight: 40,
      paddingContentHorizontal: 20,
      primaryShadow: 'none',
      defaultShadow: 'none',
    },
    Input: {
      borderRadius: 8,
      controlHeight: 40,
      paddingBlock: 10,
      paddingInline: 14,
      colorBgContainer: '#f9fafb',
      colorBorder: '#e5e7eb',
      activeShadow: '0 0 0 2px rgba(13, 77, 77, 0.1)',
    },
    Select: {
      borderRadius: 8,
      controlHeight: 40,
      colorBgContainer: '#f9fafb',
      colorBorder: '#e5e7eb',
      optionSelectedBg: '#e8f5f3',
      optionActiveBg: '#f0f9f7',
    },
    DatePicker: {
      borderRadius: 8,
      controlHeight: 40,
      colorBgContainer: '#f9fafb',
      colorBorder: '#e5e7eb',
    },
    InputNumber: {
      borderRadius: 8,
      controlHeight: 40,
      colorBgContainer: '#f9fafb',
      colorBorder: '#e5e7eb',
    },
    Tag: {
      borderRadiusSM: 16,
    },
    Modal: {
      borderRadiusLG: 12,
    },
    Card: {
      borderRadiusLG: 12,
    },
  },
};
