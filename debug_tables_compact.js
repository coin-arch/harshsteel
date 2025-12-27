
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://gyocwlhujdrsqohzhbal.supabase.co';
const supabaseKey = 'sb_publishable_B6z9QpXlNLLgNa9sMpEZyQ_O5cmxrQT';
const supabase = createClient(supabaseUrl, supabaseKey);

async function inspectPage() {
    const { data, error } = await supabase
        .from('site_pages')
        .select('*')
        .ilike('title', '%Titanium%Grade%2%')
        .limit(1)
        .single();

    if (error) { console.error(error); return; }

    if (data) {
        console.log('Page:', data.title);
        let blocks = typeof data.content_blocks === 'string' ? JSON.parse(data.content_blocks) : data.content_blocks;

        blocks.forEach((b, i) => {
            if (b.type === 'table') {
                // Heuristic: Check if it's a Mechanical Properties table
                const isMech = b.headers && b.headers.some(h => h.includes('Tensile') || h.includes('Mechanical'));

                if (isMech || b.headers.length < (b.rows[0] || []).length) {
                    console.log(`\nTable at Block ${i}`);
                    console.log('Headers:', JSON.stringify(b.headers));
                    if (b.rows && b.rows.length > 0) {
                        console.log('Row 0:', JSON.stringify(b.rows[0]));
                        console.log('Row 1:', JSON.stringify(b.rows[1]));
                    }
                }
            }
        });
    }
}

inspectPage();
