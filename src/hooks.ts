import { createZToolkit } from "./utils/ztoolkit";
import { registerMenu } from "./ui/registerMenu";

async function onStartup() {
  await Promise.all([
    Zotero.initializationPromise,
    Zotero.unlockPromise,
    Zotero.uiReadyPromise,
  ]);

  addon.data.ztoolkit = createZToolkit();

  const win = Zotero.getMainWindow();
  if (win) {
    registerMenu(win);
  }

  ztoolkit.log("Zotero AI Referencing Plugin started");

  addon.data.initialized = true;
}

function onShutdown(): void {
  ztoolkit.unregisterAll();

  addon.data.alive = false;

  // @ts-expect-error - Zotero addon instance is dynamically attached
  delete Zotero[addon.data.config.addonInstance];

  ztoolkit.log("Plugin shutdown");
}

export default {
  onStartup,
  onShutdown,
};
