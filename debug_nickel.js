
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabaseUrl = 'https://gyocwlhujdrsqohzhbal.supabase.co';
const supabaseKey = 'sb_publishable_B6z9QpXlNLLgNa9sMpEZyQ_O5cmxrQT';
const supabase = createClient(supabaseUrl, supabaseKey);

async function inspectPage() {
    const { data, error } = await supabase
        .from('site_pages')
        .select('*')
        .ilike('title', '%Titanium%Grade%2%') // Flexible search
        .limit(1)
        .single();

    if (error) {
        console.error('Error:', error);
        return;
    }

    if (data) {
        console.log('Title:', data.title);
        let blocks = data.content_blocks;
        if (typeof blocks === 'string') blocks = JSON.parse(blocks);

        blocks.forEach((b, i) => {
            console.log(`\nBlock [${i}] TYPE: ${b.type}`);
            if (b.type === 'heading') console.log('Content:', b.content);
            if (b.type === 'table') {
                console.log(`\n--- TABLE BLOCK [${i}] ---`);
                console.log('Headers Array:', JSON.stringify(b.headers));
                console.log('Header Count:', b.headers ? b.headers.length : 0);
                if (b.rows && b.rows.length > 0) {
                    console.log('Row 0 Length:', b.rows[0].length);
                    console.log('Row 0 Data:', JSON.stringify(b.rows[0]));
                    console.log('Row 1 Data:', JSON.stringify(b.rows[1]));
                    console.log('Row 2 Data:', JSON.stringify(b.rows[2]));
                }
            }
        });
    }
}

inspectPage();
