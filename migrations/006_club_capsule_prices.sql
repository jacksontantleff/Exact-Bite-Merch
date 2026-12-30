-- Capsule 01 price update after club-back, centered tee chest, inside-neck verse, and beanie cuff changes.
-- Hoodie $75, sculpted $95, tee $55, pants stay $64, crew stay $68, both beanies $28.

update products set price_cents = 7500 where id = 'hoodie';
update variants set price_cents = 7500 where product_id = 'hoodie';

update products set price_cents = 9500 where id = 'sculpted';
update variants set price_cents = 9500 where product_id = 'sculpted';

update products set price_cents = 5500 where id = 'tee';
update variants set price_cents = 5500 where product_id = 'tee';

update products set price_cents = 2800 where id = 'beanie';
update variants set price_cents = 2800 where product_id = 'beanie';

update products set price_cents = 2800 where id = 'pombeanie';
update variants set price_cents = 2800 where product_id = 'pombeanie';

update products set branding = 'Centered EXACT BITE™ chest print, EXACT BITE™ HEALTH CLUB upper-back print, and a small 1 Corinthians 10:31 print inside the back neck' where id = 'tee';
update products set branding = 'Small centered EXACT BITE chest embroidery, exactbite.com on the left wrist, EXACT BITE™ HEALTH CLUB upper-back print, and a small 1 Corinthians 10:31 print inside the back neck' where id = 'sweater';
update products set branding = 'EXACT BITE™ HEALTH CLUB satin-stitch embroidery on the front cuff' where id in ('beanie', 'pombeanie');
