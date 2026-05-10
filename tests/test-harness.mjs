const tests = [];

export function test(name, fn) {
  tests.push({ name, fn });
}

export async function runTests() {
  let failedCount = 0;

  for (const { name, fn } of tests) {
    try {
      await fn();
      console.log(`ok - ${name}`);
    } catch (error) {
      failedCount += 1;
      console.error(`not ok - ${name}`);
      console.error(error);
    }
  }

  console.log(`\n${tests.length - failedCount}/${tests.length} tests passed`);

  if (failedCount > 0) {
    process.exitCode = 1;
  }
}
