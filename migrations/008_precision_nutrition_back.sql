-- Replace the previous upper-back design on the tee and crewneck.
update products set branding = 'Centered EXACT BITE™ chest print, the Precision Nutrition / Eat With Intent back print, and a small PHIL 4:13 print inside the back neck' where id = 'tee';
update products set branding = 'Small centered EXACT BITE chest embroidery, exactbite.com on the left wrist, the Precision Nutrition / Eat With Intent back print, and a small PHIL 4:13 print inside the back neck' where id = 'sweater';

-- Keep any remaining stored product text consistent with the current design.
update products set branding = replace(replace(branding, 'EXACT BITE™ HEALTH CLUB upper-back print', 'the Precision Nutrition / Eat With Intent back print'), 'EXACT BITE™ HEALTH CLUB', 'EXACT BITE')
where branding ilike '%health club%';
