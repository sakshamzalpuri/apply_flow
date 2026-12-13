export const APPLICATION_STORAGE = "applyflow_applications"

export function loadApplications() {
    try {
        const applications = JSON.parse(localStorage.getItem(APPLICATION_STORAGE));
        return Array.isArray(applications) ? applications : [];
    } catch {
        return [];
    }
}
