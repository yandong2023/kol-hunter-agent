#!/usr/bin/env node
import { runPipeline } from './pipeline.js';
async function main() {
    const [, , productName, productUrl] = process.argv;
    if (!productName || !productUrl) {
        console.error('Usage: kol-hunter <product-name> <product-url>');
        process.exit(1);
    }
    await runPipeline({ productName, productUrl });
}
main().catch((err) => {
    console.error('Error running KOL hunter pipeline:', err);
    process.exit(1);
});
