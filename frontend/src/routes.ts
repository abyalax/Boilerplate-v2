import type { RouteConfig, RouteConfigEntry } from "@react-router/dev/routes";

const routeFiles = import.meta.glob("./app/**/*.{tsx,ts}", { import: "default" });
const manualGrouping = ["public", "protected"];
const prefixIgnored = "_";
const prefixNotFound = "404";
const prefixGrouping = {
  start: "(",
  end: ")",
};

interface FileInfo {
  filePath: string;
  segments: string[];
  fileName: string;
  isLayout: boolean;
  isPage: boolean;
  isIndex: boolean;
}

/**
 * @param routeFiles glob pattern from import.meta.glob
 * @returns FileInfo[] : parsed meta files
 */
function parseFiles(routeFiles: Record<string, unknown>): FileInfo[] {
  const files: FileInfo[] = [];

  Object.keys(routeFiles).forEach((filePath) => {
    const relativePath = filePath.replace("./app/", "");
    const segments = relativePath.split("/");
    const fileName = segments[segments.length - 1].replace(/\.(tsx|ts)$/, "");
    const pathSegments = segments.slice(0, -1);

    if (fileName.startsWith(prefixIgnored) && !fileName.includes(prefixNotFound)) return;
    const filterPrefixGrouping = pathSegments.filter((seg) => !(seg.startsWith(prefixGrouping.start) && seg.endsWith(prefixGrouping.end)));
    const cleanSegments = filterPrefixGrouping.filter((seg) => !manualGrouping.includes(seg));

    files.push({
      filePath,
      segments: cleanSegments,
      fileName,
      isLayout: fileName === "layout",
      isPage: fileName === "page",
      isIndex: fileName === "index" || fileName === "home",
    });
  });

  return files;
}

/**
 * @param parsedFile FileInfo[] hasil parsed file dari parseFiles
 * @returns RouteConfigEntry[] : array of routes for compatibility with react router 
 */
function buildRoutes(parsedFile: FileInfo[]): RouteConfigEntry[] {
  // // console.log("📂 Parsed files:");
  // parsedFile.forEach((f) =>
  //   // console.log(
  //     `  ${f.filePath} -> segments: [${f.segments.join(", ")}], type: ${f.isLayout ? "layout" : f.isPage ? "page" : f.isIndex ? "index" : "file"}`,
  //   ),
  // );

  const segmentMap = new Map<string, FileInfo[]>();

  parsedFile.forEach((file) => {
    const key = file.segments.join("/");
    if (!segmentMap.has(key)) {
      segmentMap.set(key, []);
    }
    segmentMap.get(key)!.push(file);
  });

  // console.log("🗂️  Segment map:");
  // console.dir(Object.fromEntries(segmentMap));

  function processSegment(segmentKey: string, depth: number = 0): RouteConfigEntry[] {
    const segmentFiles = segmentMap.get(segmentKey) || [];
    const results: RouteConfigEntry[] = [];
    // const indent = "  ".repeat(depth);

    // console.log(`${indent}🔄 Processing segment: "${segmentKey}"`);

    const layout = segmentFiles.find((f) => f.isLayout);
    const page = segmentFiles.find((f) => f.isPage || f.isIndex);
    const others = segmentFiles.filter((f) => !f.isLayout && !f.isPage && !f.isIndex);
    const currentSegments = segmentKey ? segmentKey.split("/") : [];
    const childKeys = Array.from(segmentMap.keys()).filter((key) => {
      if (key === segmentKey) return false;
      const keySegments = key ? key.split("/") : [];
      return keySegments.length === currentSegments.length + 1 && (segmentKey === "" || key.startsWith(segmentKey + "/"));
    });

    // console.log(`${indent}  Children: [${childKeys.join(", ")}]`);

    if (layout) {
      // console.log(`${indent}  📄 Found layout: ${layout.filePath}`);
      const layoutRoute: RouteConfigEntry = {
        file: layout.filePath,
      };
      // Set path only for non-root layouts
      if (segmentKey !== "") {
        // Convert [id] to :id, [...slug] to *
        layoutRoute.path = segmentKey
          .split("/")
          .map((seg) => {
            if (seg.startsWith("[") && seg.endsWith("]")) {
              if (seg.startsWith("[...")) {
                return "*";
              }
              return `:${seg.slice(1, -1)}`;
            }
            return seg;
          })
          .join("/");
      }

      const children: RouteConfigEntry[] = [];
      // Add page as index if exists
      if (page) {
        // console.log(`${indent}  📄 Found page: ${page.filePath} (as index)`);
        children.push({
          file: page.filePath,
          index: true,
        });
      }

      // Process child segments
      childKeys.forEach((childKey) => {
        const childRoutes = processSegment(childKey, depth + 1);

        // Make child paths relative to parent
        const relativeChildRoutes = childRoutes.map((childRoute) => {
          if (childRoute.path && segmentKey) {
            // Extract only the last segment for child path
            const childSegments = childKey.split("/");
            const lastSegment = childSegments[childSegments.length - 1];

            return {
              ...childRoute,
              path:
                lastSegment.startsWith("[") && lastSegment.endsWith("]")
                  ? lastSegment.startsWith("[...")
                    ? "*"
                    : `:${lastSegment.slice(1, -1)}`
                  : lastSegment,
            };
          }
          return childRoute;
        });

        children.push(...relativeChildRoutes);
      });

      others.forEach((file) => {
        if (!file.fileName.startsWith(prefixIgnored)) {
          // console.log(`${indent}  📄 Found other file: ${file.filePath}`);
          children.push({
            file: file.filePath,
            path: file.fileName,
          });
        }
      });

      if (children.length > 0) {
        layoutRoute.children = children;
      }

      results.push(layoutRoute);
    } else {
      if (page) {
        // console.log(`${indent}  📄 Found page without layout: ${page.filePath}`);
        const pageRoute: RouteConfigEntry = { file: page.filePath };
        if (segmentKey === "") {
          pageRoute.index = true;
        } else {
          pageRoute.path = segmentKey
            .split("/")
            .map((seg) => {
              if (seg.startsWith("[") && seg.endsWith("]")) {
                if (seg.startsWith("[...")) return "*";
                return `:${seg.slice(1, -1)}`;
              }
              return seg;
            })
            .join("/");
        }
        results.push(pageRoute);
      }

      // Process children (they'll be separate routes)
      childKeys.forEach((childKey) => {
        const childRoutes = processSegment(childKey, depth + 1);
        results.push(...childRoutes);
      });

      // Process other files
      others.forEach((file) => {
        if (!file.fileName.startsWith(prefixIgnored)) {
          let filePath = segmentKey ? `${segmentKey}/${file.fileName}` : file.fileName;

          // Convert dynamic routes in file path
          filePath = filePath
            .split("/")
            .map((seg) => {
              if (seg.startsWith("[") && seg.endsWith("]")) {
                if (seg.startsWith("[...")) {
                  return "*";
                }
                return `:${seg.slice(1, -1)}`;
              }
              return seg;
            })
            .join("/");

          results.push({
            file: file.filePath,
            path: filePath,
          });
        }
      });
    }

    return results;
  }

  const rootRoutes = processSegment("");
  const notFound = parsedFile.find((f) => f.fileName.includes(prefixNotFound));
  if (notFound) {
    rootRoutes.push({
      file: notFound.filePath,
      path: "*",
    });
  }

  return rootRoutes;
}

const files = parseFiles(routeFiles);
const routes = buildRoutes(files);

// // console.log("\n🚀 Final Routes:");
// // console.dir(routes, { depth: null, colors: true });

export default routes satisfies RouteConfig;
