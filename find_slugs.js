
const fs = require('fs');
try {
    const pages = JSON.parse(fs.readFileSync('slugs_list.json'));
    const targets = ['titanium-alloys', 'stainless-steel', 'copper-alloys-exporter'];

    // Also check 'nickel' although we think it exists
    targets.push('nickel');

    targets.forEach(t => {
        const exact = pages.find(p => p.slug === t);
        console.log(`Target: '${t}' -> Exact Match: ${exact ? 'YES' : 'NO'}`);
        if (!exact) {
            // find similar
            const keyword = t.split('-')[0];
            const similar = pages.filter(p => p.slug.toLowerCase().includes(keyword.toLowerCase()));
            console.log(`  Similar to '${keyword}':`, similar.map(s => s.slug).slice(0, 10));
        }
    });
} catch (e) {
    console.error(e);
}
