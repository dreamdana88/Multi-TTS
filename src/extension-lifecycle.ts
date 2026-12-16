import { EXTENSION_ROOT_ID, LOG_PREFIX } from './extension-meta';
import { parseExtensionSettings, type ExtensionSettings } from './extension-settings';
import type { ChatTarget } from './sillytavern-context';
import { planSettingsSync } from './settings-sync';

export type ExtensionHost = {
  readRawSettings(): unknown;
  writeSettings(settings: ExtensionSettings): void;
  removeSettings(): void;
  findSettingsRoot(): HTMLElement | null;
  onAppReady(listener: () => void): () => void;
  onPageHide(listener: () => void): () => void;
};

export type SettingsPanelMount = {
  mount(root: HTMLElement, settings: ExtensionSettings): void;
  syncChatTarget?(target: ChatTarget | null, settings?: ExtensionSettings): void;
  unmount(): void;
};

export type RuntimeSideEffects = {
  stopPlayback?: () => void;
  clearCache?: () => void | Promise<void>;
  startRuntime?: () => void;
  stopRuntime?: () => void;
  syncInjection?: () => void;
  refreshDecorations?: () => void;
};

export function createExtensionRuntime(
  host: ExtensionHost,
  panel: SettingsPanelMount,
  side_effects: RuntimeSideEffects = {},
) {
  let active = false;
  let pending_app_ready = false;
  let stop_app_ready: (() => void) | null = null;
  let stop_pagehide: (() => void) | null = null;
  let root: HTMLElement | null = null;

  function currentSettings(): ExtensionSettings {
    return parseExtensionSettings(host.readRawSettings());
  }

  function ensureSettingsPersisted(): ExtensionSettings {
    const settings = currentSettings();
    host.writeSettings(settings);
    return settings;
  }

  function mountIfPossible(): boolean {
    if (active) {
      return true;
    }

    const existing = document.getElementById(EXTENSION_ROOT_ID);
    if (existing) {
      existing.remove();
    }

    const container = host.findSettingsRoot();
    if (!container) {
      return false;
    }

    root = document.createElement('div');
    root.id = EXTENSION_ROOT_ID;
    root.dataset.tavernMultiTts = 'settings';
    container.appendChild(root);
    panel.mount(root, currentSettings());

    stop_pagehide = host.onPageHide(() => {
      teardown({ removeSettings: false });
    });
    active = true;
    side_effects.startRuntime?.();
    console.info(`${LOG_PREFIX} settings panel mounted`);
    return true;
  }

  function teardown(options: { removeSettings: boolean }) {
    side_effects.stopRuntime?.();
    side_effects.stopPlayback?.();
    stop_app_ready?.();
    stop_app_ready = null;
    pending_app_ready = false;

    stop_pagehide?.();
    stop_pagehide = null;

    panel.unmount();

    const mounted = root ?? document.getElementById(EXTENSION_ROOT_ID);
    mounted?.remove();
    root = null;
    active = false;

    if (options.removeSettings) {
      host.removeSettings();
    }
  }

  function activate() {
    if (active || pending_app_ready) {
      return;
    }

    ensureSettingsPersisted();

    if (mountIfPossible()) {
      return;
    }

    pending_app_ready = true;
    stop_app_ready = host.onAppReady(() => {
      const should_mount = pending_app_ready;
      pending_app_ready = false;
      const stop = stop_app_ready;
      stop_app_ready = null;
      stop?.();
      if (!should_mount) {
        return;
      }
      if (!mountIfPossible()) {
        console.error(
          `${LOG_PREFIX} 未找到扩展设置容器 (#extensions_settings2 / #extensions_settings)，无法挂载设置面板`,
        );
      }
    });
  }

  function setEnabled(enabled: boolean) {
    const settings = currentSettings();
    settings.enabled = enabled;
    host.writeSettings(settings);
    side_effects.syncInjection?.();
    side_effects.refreshDecorations?.();
  }

  function setInjectEnabled(inject_enabled: boolean) {
    const settings = currentSettings();
    settings.injectEnabled = inject_enabled;
    host.writeSettings(settings);
    side_effects.syncInjection?.();
  }

  return {
    activate,
    disable() {
      teardown({ removeSettings: false });
      console.info(`${LOG_PREFIX} disabled`);
    },
    destroy() {
      teardown({ removeSettings: false });
    },
    install() {
      ensureSettingsPersisted();
    },
    clean() {
      teardown({ removeSettings: true });
      console.info(`${LOG_PREFIX} settings cleaned`);
      return side_effects.clearCache?.();
    },
    delete() {
      teardown({ removeSettings: true });
      console.info(`${LOG_PREFIX} deleted`);
      return side_effects.clearCache?.();
    },
    syncChatTarget(target: ChatTarget | null, settings?: ExtensionSettings) {
      if (!active) return;
      // chat-runtime 本身负责注入和装饰，不走面板更新入口再刷新一遍。
      if (settings) host.writeSettings(settings);
      panel.syncChatTarget?.(target, settings);
    },
    updateSettings(next: ExtensionSettings) {
      const previous = currentSettings();
      host.writeSettings(parseExtensionSettings(next));
      const plan = planSettingsSync(previous, currentSettings());
      if (plan.syncInjection) {
        side_effects.syncInjection?.();
      }
      if (plan.refreshDecorations) {
        side_effects.refreshDecorations?.();
      }
    },
    setEnabled,
    setInjectEnabled,
    isActive() {
      return active;
    },
  };
}

export function findSettingsRoot(): HTMLElement | null {
  return (
    document.querySelector<HTMLElement>('#extensions_settings2') ??
    document.querySelector<HTMLElement>('#extensions_settings')
  );
}
