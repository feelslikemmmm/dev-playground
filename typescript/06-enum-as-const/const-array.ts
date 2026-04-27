const TABS = ['home', 'shop', 'ticket', 'my'] as const;
type Tab = (typeof TABS)[number];

function isTab(value: string): value is Tab {
  return (TABS as readonly string[]).includes(value);
}

const fromUrl = 'shop';
if (isTab(fromUrl)) console.log('유효한 탭', fromUrl);
