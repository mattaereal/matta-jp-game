import type { CSSProperties, FC, ReactNode } from 'react';
import { useSyncExternalStore } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Drawer } from 'vaul';
import { X } from 'lucide-react';

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

/**
 * Inline fallback so visually-hidden accessible titles/descriptions never leak
 * visually even before utility CSS defines `.sr-only`.
 */
const SR_ONLY_STYLE: CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

function subscribeMobileQuery(callback: () => void): () => void {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return () => {};
  }
  const mql = window.matchMedia(MOBILE_MEDIA_QUERY);
  mql.addEventListener('change', callback);
  return () => {
    mql.removeEventListener('change', callback);
  };
}

function getMobileSnapshot(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

function getMobileServerSnapshot(): boolean {
  return false;
}

function useIsMobileViewport(): boolean {
  return useSyncExternalStore(
    subscribeMobileQuery,
    getMobileSnapshot,
    getMobileServerSnapshot
  );
}

export interface ResponsiveOverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Optional custom desktop panel className (e.g. 'chapter-map-panel', 'stamp-book-panel', 'srs-quiz-panel', 'visual-spotlight-panel') */
  panelClassName?: string;
  /** Render title visually hidden if child renders its own rich modal header, while keeping full a11y Dialog.Title / Drawer.Title! */
  hideDefaultHeader?: boolean;
  /** Localized aria-label for the default close button */
  closeLabel: string;
  /** Restrict mobile Vaul drawer drag-to-dismiss to the handle pill (prevents drag conflicts with interactive content) */
  handleOnly?: boolean;
  children: ReactNode;
}

/**
 * Adaptive overlay primitive:
 * - Desktop (>= 768px): Base UI Dialog with focus trapping, scroll lock,
 *   Escape/backdrop dismissal, and smooth CSS transition hooks.
 * - Mobile (< 768px): Vaul Drawer bottom sheet with grab handle pill,
 *   velocity swipe-down dismissal, and safe-area bottom padding.
 */
export const ResponsiveOverlay: FC<ResponsiveOverlayProps> = ({
  open,
  onOpenChange,
  title,
  description,
  panelClassName,
  hideDefaultHeader = false,
  closeLabel,
  handleOnly = false,
  children,
}) => {
  const isMobile = useIsMobileViewport();

  if (isMobile) {
    const drawerBodyClass = ['responsive-drawer-body', panelClassName]
      .filter(Boolean)
      .join(' ');

    return (
      <Drawer.Root
        open={open}
        onOpenChange={onOpenChange}
        shouldScaleBackground={false}
        repositionInputs={false}
        handleOnly={handleOnly}
        autoFocus
      >
        <Drawer.Portal>
          <Drawer.Overlay className="responsive-drawer-overlay" />
          <Drawer.Content
            className="responsive-drawer-content"
            data-panel={panelClassName || undefined}
            {...(!description ? { 'aria-describedby': undefined } : {})}
          >
            <div className="responsive-drawer-handle-row">
              <Drawer.Handle className="responsive-drawer-handle" />
            </div>

            {hideDefaultHeader ? (
              <>
                <Drawer.Title className="sr-only" style={SR_ONLY_STYLE}>
                  {title}
                </Drawer.Title>
                {description ? (
                  <Drawer.Description className="sr-only" style={SR_ONLY_STYLE}>
                    {description}
                  </Drawer.Description>
                ) : null}
              </>
            ) : (
              <div className="responsive-drawer-header">
                <div className="responsive-drawer-heading">
                  <Drawer.Title className="responsive-drawer-title">
                    {title}
                  </Drawer.Title>
                  {description ? (
                    <Drawer.Description className="responsive-drawer-description">
                      {description}
                    </Drawer.Description>
                  ) : null}
                </div>
                <Drawer.Close
                  className="responsive-overlay-close icon-btn"
                  aria-label={closeLabel}
                >
                  <X size={18} aria-hidden="true" />
                </Drawer.Close>
              </div>
            )}

            <div className={drawerBodyClass}>{children}</div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  const popupClass = ['responsive-dialog-popup', panelClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => onOpenChange(nextOpen)}
      modal
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="responsive-dialog-backdrop" />
        <Dialog.Viewport className="responsive-dialog-viewport">
          <Dialog.Popup className={popupClass}>
            {hideDefaultHeader ? (
              <>
                <Dialog.Title className="sr-only" style={SR_ONLY_STYLE}>
                  {title}
                </Dialog.Title>
                {description ? (
                  <Dialog.Description className="sr-only" style={SR_ONLY_STYLE}>
                    {description}
                  </Dialog.Description>
                ) : null}
              </>
            ) : (
              <div className="responsive-dialog-header">
                <div className="responsive-dialog-heading">
                  <Dialog.Title className="responsive-dialog-title">
                    {title}
                  </Dialog.Title>
                  {description ? (
                    <Dialog.Description className="responsive-dialog-description">
                      {description}
                    </Dialog.Description>
                  ) : null}
                </div>
                <Dialog.Close
                  className="responsive-overlay-close icon-btn"
                  aria-label={closeLabel}
                >
                  <X size={18} aria-hidden="true" />
                </Dialog.Close>
              </div>
            )}

            {children}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
