
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabaseUrl = 'https://gyocwlhujdrsqohzhbal.supabase.co';
const supabaseKey = 'sb_publishable_B6z9QpXlNLLgNa9sMpEZyQ_O5cmxrQT';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testFetch() {
    console.log("Fetching all slugs...");

    // List all pages
    const { data: pages, error: listError } = await supabase
        .from('site_pages')
        .select('slug, title');

    if (listError) {
        console.error("Error listing pages:", listError);
    } else {
        console.log(`Found ${pages.length} pages.`);
        fs.writeFileSync('slugs_list.json', JSON.stringify(pages, null, 2));
        console.log("Slugs written to slugs_list.json");
    }
}

testFetch();
