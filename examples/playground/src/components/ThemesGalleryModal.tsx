import React from 'react';
import {
  Modal,
  Button,
  Badge,
  Grid,
  Card,
  CardContent,
  FRUTIGER_THEMES,
  FrutigerThemeName,
  IconCheck,
  IconSparkles,
  IconDownload,
} from '@frutiger.js/react';

export interface ThemesGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTheme: FrutigerThemeName;
  onSelectTheme: (theme: FrutigerThemeName) => void;
  onCopySnippet: (label: string, code: string) => void;
}

export const ThemesGalleryModal: React.FC<ThemesGalleryModalProps> = ({
  isOpen,
  onClose,
  activeTheme,
  onSelectTheme,
  onCopySnippet,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Frutiger.js Themes (Bootswatch-Style Presets)"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <p style={{ margin: 0, fontSize: '0.925rem', color: 'var(--fj-color-text-muted)' }}>
          Switch themes live across the entire site, or copy the drop-in CSS / CDN link for any
          preset—just like Bootswatch.
        </p>

        <Grid minChildWidth="240px" gap="1rem">
          {FRUTIGER_THEMES.map(theme => {
            const isActive = theme.id === activeTheme;
            const cdnTag = `<link rel="stylesheet" href="${theme.cdnUrl}" />`;
            const npmImport = `import '@frutiger.js/core/themes/${theme.id}.css';`;

            return (
              <Card
                key={theme.id}
                variant="glass"
                style={{
                  border: isActive ? `2px solid ${theme.primaryColor}` : undefined,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '68px',
                    background: theme.previewGradient,
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    padding: '0.6rem 0.85rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.5)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: theme.primaryColor,
                        border: '2px solid #fff',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                      }}
                    />
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: theme.secondaryColor,
                        border: '2px solid #fff',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                      }}
                    />
                  </div>
                  {isActive && <Badge variant="primary">Active</Badge>}
                </div>

                <CardContent style={{ padding: '0.9rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <strong style={{ fontSize: '1rem', color: 'var(--fj-color-text)' }}>
                      {theme.name}
                    </strong>
                    <code
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.12rem 0.4rem',
                        borderRadius: 'var(--fj-radius-sm)',
                        background: 'rgba(255,255,255,0.6)',
                        color: 'var(--fj-color-text-muted)',
                      }}
                    >
                      {theme.id}
                    </code>
                  </div>

                  <p
                    style={{
                      margin: '0 0 0.85rem 0',
                      fontSize: '0.8rem',
                      lineHeight: 1.4,
                      color: 'var(--fj-color-text-muted)',
                      minHeight: '2.2rem',
                    }}
                  >
                    {theme.tagline}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <Button
                      size="sm"
                      variant={isActive ? 'primary' : 'aero'}
                      leftIcon={isActive ? <IconCheck size={14} /> : <IconSparkles size={14} />}
                      onClick={() => onSelectTheme(theme.id)}
                    >
                      {isActive ? 'Applied' : 'Preview'}
                    </Button>
                    <Button
                      size="sm"
                      variant="glass"
                      leftIcon={<IconDownload size={14} />}
                      onClick={() => onCopySnippet(`${theme.name} CDN <link>`, cdnTag)}
                      title="Copy jsDelivr CDN <link> tag"
                    >
                      CDN
                    </Button>
                    <Button
                      size="sm"
                      variant="glass"
                      onClick={() => onCopySnippet(`${theme.name} NPM import`, npmImport)}
                      title="Copy ES module CSS import"
                    >
                      @import
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </Grid>
      </div>
    </Modal>
  );
};
