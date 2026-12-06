/** <html data-page>: the page kind, for the page CSS of the home, brand, app and text pages. */
export function pageKind(page: string | null): "home" | "apps" | "brand" | "app" | "doc" {
  return page === "home" ? "home" : page === "apps" ? "apps" : page === "brand" ? "brand" : page === "hungi" || page === "xedge" || page === "xedge-model" || page === "xedge-dataset" ? "app" : "doc";
}
