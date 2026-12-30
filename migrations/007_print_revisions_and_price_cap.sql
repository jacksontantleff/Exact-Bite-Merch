-- Restore brand-only beanie cuffs and simplify the tee and crewneck inside-neck print.
update products set branding = 'Centered EXACT BITE™ chest print, the Precision Nutrition / Eat With Intent back print, and a small PHIL 4:13 print inside the back neck' where id = 'tee';
update products set branding = 'Small centered EXACT BITE chest embroidery, exactbite.com on the left wrist, the Precision Nutrition / Eat With Intent back print, and a small PHIL 4:13 print inside the back neck' where id = 'sweater';
update products set branding = 'EXACT BITE satin-stitch embroidery on the front cuff' where id in ('beanie', 'pombeanie');

-- Cap ongoing single-item profit at $20, using the conservative migration 006 calculation:
-- retail - (2.9% * retail + $0.30 Stripe fee) - Printful manufacturing cost - Printful shipping.
-- Customer-paid shipping is excluded conservatively; one-time digitization is excluded.
-- Tee $51: profit $19.96; hoodie $73: $19.17; crewneck $67: $19.39; sculpted hoodie $90: $19.82.
-- Pants remain $64 and both beanies remain $28.
update products set price_cents = 5100 where id = 'tee';
update variants set price_cents = 5100 where product_id = 'tee';
update products set price_cents = 7300 where id = 'hoodie';
update variants set price_cents = 7300 where product_id = 'hoodie';
update products set price_cents = 6700 where id = 'sweater';
update variants set price_cents = 6700 where product_id = 'sweater';
update products set price_cents = 9000 where id = 'sculpted';
update variants set price_cents = 9000 where product_id = 'sculpted';
