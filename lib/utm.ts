export type UtmData = {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_content?: string;
    utm_term?: string;
    landing_page?: string;
    captured_at?: string;
};

const UTM_STORAGE_KEY = 'app_utm_data';
const UTM_KEYS = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
] as const;

export const getStoredUtm = (): UtmData | null => {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(UTM_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as UtmData) : null;
    } catch {
        return null;
    }
};

export const captureUtmFromUrl = (currentUrl?: string): UtmData | null => {
    if (typeof window === 'undefined') return null;

    const url = new URL(currentUrl ?? window.location.href);
    const params = url.searchParams;

    console.log("Params: ", params);

    const incoming: UtmData = {};
    let hasAnyUtm = false;

    for (const key of UTM_KEYS) {
        const val = params.get(key)?.trim();
        if (val) {
            incoming[key] = val.toLowerCase();
            hasAnyUtm = true;
        }
    }

    const existing = getStoredUtm();

    if (!hasAnyUtm) {
        return existing;
    }

    const merged: UtmData = {
        ...(existing ?? {}),
        ...incoming,
        landing_page: existing?.landing_page ?? `${url.origin}${url.pathname}`,
        captured_at: existing?.captured_at ?? new Date().toISOString(),
    };

    window.localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
    console.log(merged);
    return merged;
};