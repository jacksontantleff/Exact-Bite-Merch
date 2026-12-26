-- Point every variant at the branded Exact Bite product photo for its colorway.
update variants set image = '/products/' || product_id || '-' || color_id || '-branded.jpg'
where product_id in ('hoodie', 'pants', 'sweater', 'beanie');
