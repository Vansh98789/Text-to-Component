let versions :any= [];

export function saveVersion(data:any) {
  versions.push({
    id: versions.length,
    ...data,
  });
}

export function getVersions() {
  return versions;
}
