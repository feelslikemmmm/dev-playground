const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url) {
  await sleep(50);
  if (url.includes('404')) throw new Error(`Not Found: ${url}`);
  return { url, ok: true };
}

async function main() {
  try {
    const a = await fetchJson('/api/a');
    console.log(a);
    await fetchJson('/api/404');
  } catch (e) {
    console.error('잡힌 에러:', e.message);
  }

  // 병렬로 실행하려면 await를 나중에
  const [x, y] = await Promise.all([fetchJson('/x'), fetchJson('/y')]);
  console.log(x.url, y.url);
}

main();
