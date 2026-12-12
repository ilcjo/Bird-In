import { APP_VERSION } from "../config/version";

export const checkForNewVersion = async () => {
  try {
    const response = await fetch(`/version.json?t=${Date.now()}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();

    return data.version && data.version !== APP_VERSION;
  } catch (error) {
    console.error("Error comprobando la versión:", error);
    return false;
  }
};