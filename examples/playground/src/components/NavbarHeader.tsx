import React from 'react';
import {
  Navbar,
  NavLink,
  Button,
  Avatar,
  IconWater,
  IconStar,
  IconSparkles,
  IconLeaf,
  IconSun,
  IconMonitor,
  IconCloud,
  IconClose,
  IconBubble,
  IconAeroOrb,
  Dropdown,
  DropdownItem,
  DropdownHeader,
  DropdownDivider,
  AeroCursorMode,
  AeroBackgroundFXMode,
  FRUTIGER_THEMES,
  FrutigerThemeName,
} from '@frutiger.js/react';

export interface NavbarHeaderProps {
  activeNav: string;
  onNavClick: (nav: string) => void;
  onExploreIcons: () => void;
  onExploreResponsive: () => void;
  activeTheme?: FrutigerThemeName;
  onSelectTheme?: (theme: FrutigerThemeName) => void;
  onOpenThemesGallery?: () => void;
  ambientFXMode?: AeroBackgroundFXMode;
  onSelectAmbientFXMode?: (mode: AeroBackgroundFXMode) => void;
  isWaterRippleEnabled?: boolean;
  onToggleWaterRipple?: () => void;
  cursorMode?: AeroCursorMode;
  onSelectCursorMode?: (mode: AeroCursorMode) => void;
}

export const NavbarHeader: React.FC<NavbarHeaderProps> = React.memo(
  ({
    activeNav,
    onNavClick,
    onExploreIcons,
    onExploreResponsive,
    activeTheme = 'aero',
    onSelectTheme,
    onOpenThemesGallery,
    ambientFXMode = 'bubbles',
    onSelectAmbientFXMode,
    isWaterRippleEnabled = true,
    onToggleWaterRipple,
    cursorMode = 'droplet',
    onSelectCursorMode,
  }) => {
    const currentThemeMeta =
      FRUTIGER_THEMES.find(theme => theme.id === activeTheme) ?? FRUTIGER_THEMES[0];
    return (
      <header role="banner">
        <Navbar
          brand={
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div
                className="fj-animate-bubble"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 35% 30%, #ffffff 0%, #38bdf8 50%, #0284c7 100%)',
                  boxShadow: 'inset 0 1px 1px #fff, 0 4px 10px rgba(2, 132, 199, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <IconWater size={18} />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                Frutiger<span style={{ color: 'var(--fj-color-sky-700)' }}>.js</span>
              </span>
            </div>
          }
          actions={
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'nowrap' }}
            >
              {/* Bootswatch-style Theme Switcher Dropdown */}
              {onSelectTheme && (
                <Dropdown
                  align="right"
                  trigger={
                    <Button
                      variant="glass"
                      size="sm"
                      leftIcon={
                        <span
                          aria-hidden="true"
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: currentThemeMeta.primaryColor,
                            border: '1.5px solid #fff',
                            boxShadow: '0 0 0 1px rgba(0,0,0,0.12)',
                            display: 'inline-block',
                          }}
                        />
                      }
                      title="Switch Frutiger.js Theme"
                      style={{ minWidth: 0, paddingInline: '0.65rem' }}
                    >
                      <span className="fj-hide-mobile">{currentThemeMeta.name} ▾</span>
                      <span className="fj-hide-desktop" style={{ fontSize: '0.75rem' }}>
                        Theme
                      </span>
                    </Button>
                  }
                >
                  <DropdownHeader>Bootswatch-Style Themes</DropdownHeader>
                  {FRUTIGER_THEMES.map(theme => (
                    <DropdownItem
                      key={theme.id}
                      icon={
                        <span
                          aria-hidden="true"
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            background: theme.previewGradient,
                            border: '1px solid rgba(255,255,255,0.85)',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                            display: 'inline-block',
                          }}
                        />
                      }
                      isActive={activeTheme === theme.id}
                      showCheck
                      onClick={() => onSelectTheme(theme.id)}
                    >
                      {theme.name}
                    </DropdownItem>
                  ))}
                  {onOpenThemesGallery && (
                    <>
                      <DropdownDivider />
                      <DropdownItem
                        icon={<IconSparkles size={16} />}
                        onClick={onOpenThemesGallery}
                      >
                        Themes &amp; CDN Links...
                      </DropdownItem>
                    </>
                  )}
                </Dropdown>
              )}

              {/* Unified Effects Selector Dropdown (Ambient FX + Desktop Cursor) */}
              {(onSelectAmbientFXMode || onSelectCursorMode) && (
                <Dropdown
                  align="right"
                  trigger={
                    <Button
                      variant={ambientFXMode !== 'none' ? 'aero' : 'glass'}
                      size="sm"
                      leftIcon={<IconSparkles size={14} />}
                      title="Configure Ambient FX & Desktop Cursor"
                      style={{ minWidth: 0, paddingInline: '0.65rem' }}
                    >
                      <span className="fj-hide-mobile">Effects ▾</span>
                      <span className="fj-hide-desktop" style={{ fontSize: '0.75rem' }}>
                        FX
                      </span>
                    </Button>
                  }
                >
                  {onSelectAmbientFXMode && (
                    <>
                      <DropdownHeader>Ambient Background FX</DropdownHeader>
                      <DropdownItem
                        icon={<IconWater size={16} />}
                        isActive={ambientFXMode === 'bubbles'}
                        showCheck
                        onClick={() => onSelectAmbientFXMode('bubbles')}
                      >
                        Water Bubbles &amp; Ripples
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconSparkles size={16} />}
                        isActive={ambientFXMode === 'aurora'}
                        showCheck
                        onClick={() => onSelectAmbientFXMode('aurora')}
                      >
                        Aurora &amp; Sunbeams
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconLeaf size={16} />}
                        isActive={ambientFXMode === 'leaves'}
                        showCheck
                        onClick={() => onSelectAmbientFXMode('leaves')}
                      >
                        Floating Botanical Leaves
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconCloud size={16} />}
                        isActive={ambientFXMode === 'clouds'}
                        showCheck
                        onClick={() => onSelectAmbientFXMode('clouds')}
                      >
                        Drifting Aero Clouds
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconClose size={16} />}
                        isActive={ambientFXMode === 'none'}
                        showCheck
                        onClick={() => onSelectAmbientFXMode('none')}
                      >
                        Disable Ambient FX
                      </DropdownItem>
                    </>
                  )}
                  {onSelectCursorMode && (
                    <>
                      {onSelectAmbientFXMode && <DropdownDivider />}
                      <DropdownHeader>Desktop Cursor Style</DropdownHeader>
                      <DropdownItem
                        icon={<IconWater size={16} />}
                        isActive={cursorMode === 'droplet'}
                        showCheck
                        onClick={() => onSelectCursorMode('droplet')}
                      >
                        Aero Water Droplet
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconBubble size={16} />}
                        isActive={cursorMode === 'bubble'}
                        showCheck
                        onClick={() => onSelectCursorMode('bubble')}
                      >
                        Iridescent Soap Bubble
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconAeroOrb size={16} />}
                        isActive={cursorMode === 'cyber'}
                        showCheck
                        onClick={() => onSelectCursorMode('cyber')}
                      >
                        Cyber Aurora Plasma
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconSparkles size={16} />}
                        isActive={cursorMode === 'crystal'}
                        showCheck
                        onClick={() => onSelectCursorMode('crystal')}
                      >
                        Specular Crystal
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconLeaf size={16} />}
                        isActive={cursorMode === 'nature'}
                        showCheck
                        onClick={() => onSelectCursorMode('nature')}
                      >
                        Biosphere Emerald
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconSun size={16} />}
                        isActive={cursorMode === 'classic'}
                        showCheck
                        onClick={() => onSelectCursorMode('classic')}
                      >
                        Classic Web 2.0
                      </DropdownItem>
                      <DropdownItem
                        icon={<IconMonitor size={16} />}
                        isActive={cursorMode === 'default'}
                        showCheck
                        onClick={() => onSelectCursorMode('default')}
                      >
                        System Native
                      </DropdownItem>
                    </>
                  )}
                </Dropdown>
              )}

              {!onSelectAmbientFXMode && onToggleWaterRipple && (
                <Button
                  variant={isWaterRippleEnabled ? 'aero' : 'glass'}
                  size="sm"
                  leftIcon={<IconWater size={14} />}
                  onClick={onToggleWaterRipple}
                  title="Toggle interactive Water Ripple & Bubble FX"
                  style={{ minWidth: 0, paddingInline: '0.6rem' }}
                >
                  <span className="fj-hide-mobile">
                    {isWaterRippleEnabled ? 'Water FX: ON' : 'Water FX: OFF'}
                  </span>
                  <span className="fj-hide-desktop" style={{ fontSize: '0.75rem' }}>
                    {isWaterRippleEnabled ? 'FX' : 'OFF'}
                  </span>
                </Button>
              )}

              <span className="fj-hide-mobile">
                <Avatar name="Biagio Scaglia" size="sm" />
              </span>
              <a
                href="https://github.com/biagio-scaglia/frutiger-js"
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<IconStar size={14} />}
                  style={{ minWidth: 0, paddingInline: '0.6rem' }}
                >
                  <span className="fj-hide-mobile">GitHub</span>
                </Button>
              </a>
            </div>
          }
        >
          <NavLink
            href="#overview"
            isActive={activeNav === 'overview'}
            onClick={() => onNavClick('overview')}
          >
            Overview
          </NavLink>
          <NavLink
            href="#widgets"
            isActive={activeNav === 'widgets'}
            onClick={() => onNavClick('widgets')}
          >
            Dashboard
          </NavLink>
          <NavLink
            href="#components"
            isActive={activeNav === 'components'}
            onClick={() => onNavClick('components')}
          >
            Components
          </NavLink>
          <Dropdown
            trigger={
              <button
                type="button"
                className={`fj-navbar__link ${
                  ['icons', 'responsive-lab', 'tokens', 'creator'].includes(activeNav)
                    ? 'fj-navbar__link--active'
                    : ''
                }`}
              >
                Explore ▾
              </button>
            }
          >
            <DropdownHeader>Showcase &amp; Labs</DropdownHeader>
            <DropdownItem
              icon={<IconSparkles size={16} />}
              isActive={activeNav === 'icons'}
              onClick={() => {
                onNavClick('icons');
                onExploreIcons();
                window.location.hash = '#components';
              }}
            >
              Aero Icons
            </DropdownItem>
            <DropdownItem
              icon={<IconMonitor size={16} />}
              isActive={activeNav === 'responsive-lab'}
              onClick={() => {
                onNavClick('responsive-lab');
                onExploreResponsive();
                window.location.hash = '#components';
              }}
            >
              Responsive Lab
            </DropdownItem>
            <DropdownItem
              icon={<IconAeroOrb size={16} />}
              isActive={activeNav === 'tokens'}
              onClick={() => {
                onNavClick('tokens');
                window.location.hash = '#tokens';
              }}
            >
              Design Tokens
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem
              icon={<IconStar size={16} />}
              isActive={activeNav === 'creator'}
              onClick={() => {
                onNavClick('creator');
                window.location.hash = '#creator';
              }}
            >
              Biagio Scaglia
            </DropdownItem>
          </Dropdown>
        </Navbar>
      </header>
    );
  }
);
NavbarHeader.displayName = 'NavbarHeader';
