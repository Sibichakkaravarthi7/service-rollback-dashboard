export function assess(input) {
  if (!input || !Array.isArray(input.releases) || input.releases.length === 0) throw Error('releases must be nonempty');
  if (!Number.isFinite(input.maxErrorRate) || input.maxErrorRate < 0 || input.maxErrorRate > 1 ||
      !Number.isSafeInteger(input.minRequests) || input.minRequests < 1) throw Error('Invalid health thresholds');
  const ids = new Set();
  const releases=input.releases.map(release=>{
    if (!release || typeof release.version !== 'string' || !/^[\w.-]+$/.test(release.version) ||
        ids.has(release.version) || !Number.isSafeInteger(release.requests) || release.requests < 0 ||
        !Number.isSafeInteger(release.errors) || release.errors < 0 || release.errors > release.requests ||
        !Number.isSafeInteger(release.revision) || release.revision < 1 ||
        !Number.isFinite(Date.parse(release.deployedAt))) throw Error('Invalid release data');
    ids.add(release.version);
    const errorRate=release.requests===0 ? null : release.errors/release.requests;
    return {...release,errorRate,healthy:release.requests>=input.minRequests && errorRate<=input.maxErrorRate};
  });
  const current=releases.find(r=>r.version===input.currentVersion);
  if (!current) throw Error('Current release is missing');
  const candidates=releases.filter(r=>r.healthy && r.revision<current.revision && Date.parse(r.deployedAt)<Date.parse(current.deployedAt))
    .sort((a,b)=>b.revision-a.revision);
  return {...input,releases,candidates};
}
