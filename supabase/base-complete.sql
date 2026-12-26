-- Base complète de ce site : son espace réservé dans un projet Supabase partagé.
-- Administrateurs : un seul endroit, invisible du public
create schema prive;
create table prive.admins (user_id uuid not null references auth.users(id) on delete cascade, site text not null, primary key (user_id, site));
alter table prive.admins enable row level security;
create function prive.est_admin(_site text) returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from prive.admins where user_id = (select auth.uid()) and site in (_site, '*')) $$;
revoke all on function prive.est_admin(text) from public;
grant usage on schema prive to authenticated;
grant execute on function prive.est_admin(text) to authenticated;

-- ===== lumiere =====
create schema lumiere;
grant usage on schema lumiere to anon, authenticated, service_role;
create table lumiere.products (
  id text primary key default gen_random_uuid()::text,
  name text not null, description text not null default '', price integer not null check (price > 0),
  image_url text not null default '', category text not null default 'Oriental', stock integer not null default 0 check (stock >= 0),
  notes_top text default '', notes_heart text default '', notes_base text default '', volume_ml integer not null default 100,
  created_at timestamptz not null default now());
create table lumiere.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null, customer_phone text not null, customer_address text not null, customer_city text not null,
  customer_notes text not null default '', items jsonb not null, total bigint not null,
  status text not null default 'pending' check (status in ('pending','shipped','delivered','cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid')),
  created_at timestamptz not null default now());
alter table lumiere.products enable row level security;
alter table lumiere.orders enable row level security;
grant select on lumiere.products to anon, authenticated;
grant insert, update, delete on lumiere.products to authenticated;
grant select, update on lumiere.orders to authenticated;
create policy "lecture publique" on lumiere.products for select using (true);
create policy "admin gere" on lumiere.products for all to authenticated using (prive.est_admin('lumiere')) with check (prive.est_admin('lumiere'));
create policy "admin lit" on lumiere.orders for select to authenticated using (prive.est_admin('lumiere'));
create policy "admin modifie" on lumiere.orders for update to authenticated using (prive.est_admin('lumiere')) with check (prive.est_admin('lumiere'));
-- Le prix et le stock sont toujours relus ici, jamais pris dans le navigateur
create function lumiere.passer_commande(client jsonb, articles jsonb) returns jsonb language plpgsql security definer set search_path = ''
as $$
declare a record; p record; lignes jsonb := '[]'; somme bigint := 0; nouveau uuid; c text[];
begin
  c := array[left(trim(coalesce(client->>'customer_name','')),120), left(trim(coalesce(client->>'customer_phone','')),30), left(trim(coalesce(client->>'customer_address','')),300), left(trim(coalesce(client->>'customer_city','')),120)];
  if '' = any(c) then return jsonb_build_object('error','Nom, téléphone, adresse et ville sont obligatoires'); end if;
  if jsonb_typeof(articles) is distinct from 'array' or jsonb_array_length(articles) not between 1 and 50 then return jsonb_build_object('error','Panier invalide'); end if;
  for a in select x->>'product_id' as pid, sum(case when x->>'quantity' ~ '^[0-9]{1,2}$' then (x->>'quantity')::int else 0 end)::int as qte, min(case when x->>'quantity' ~ '^[0-9]{1,2}$' then (x->>'quantity')::int else 0 end) as mini from jsonb_array_elements(articles) x group by 1 loop
    if a.mini < 1 then return jsonb_build_object('error','Panier invalide'); end if;
    select * into p from lumiere.products where id = a.pid;
    if not found then return jsonb_build_object('error','Un parfum de votre panier n''est plus disponible'); end if;
    if p.stock < a.qte then return jsonb_build_object('error','Stock insuffisant pour ' || p.name); end if;
    lignes := lignes || jsonb_build_object('product_id',p.id,'product_name',p.name,'quantity',a.qte,'price',p.price);
    somme := somme + p.price::bigint * a.qte;
  end loop;
  insert into lumiere.orders (customer_name, customer_phone, customer_address, customer_city, customer_notes, items, total)
  values (c[1], c[2], c[3], c[4], left(trim(coalesce(client->>'customer_notes','')),1000), lignes, somme) returning id into nouveau;
  return jsonb_build_object('success', true, 'id', nouveau);
end $$;
revoke all on function lumiere.passer_commande(jsonb, jsonb) from public;
grant execute on function lumiere.passer_commande(jsonb, jsonb) to anon, authenticated;
insert into lumiere.products (id, name, description, price, image_url, category, stock, notes_top, notes_heart, notes_base, volume_ml) values
('1','Nuit Dorée','Un sillage envoûtant de rose et de oud, signature de nos maîtres parfumeurs. Cette fragrance orientale d''exception capture l''essence même du luxe, avec une ouverture fraîche de bergamote qui laisse place à un cœur de rose et d''oud d''une profondeur envoûtante.', 890000, '/parfums/1.jpg', 'Oriental', 15, 'Bergamote, Rose','Oud, Ambre','Musc blanc, Vanille', 100),
('2','Lumière de Soie','Fraîcheur lumineuse et délicate, pour une femme qui ose être remarquée. Un bouquet floral sophistiqué qui évoque les jardins de Grasse au petit matin.', 750000, '/parfums/2.jpg', 'Floral', 22, 'Jasmin, Ylang-ylang','Pivoine, Iris','Cèdre, Musc', 75),
('3','Forêt Secrète','La profondeur mystérieuse des bois anciens, une ode à la nature sauvage. Un voyage olfactif au cœur des forêts centenaires.', 950000, '/parfums/3.jpg', 'Boisé', 8, 'Vétiver, Pin','Cèdre, Patchouli','Cuir, Encens', 100),
('4','Désert d''Or','Chaleur sensuelle du sable chaud, une invitation au voyage vers les contrées dorées d''Orient.', 1120000, '/parfums/4.jpg', 'Oriental', 5, 'Safran, Cardamome','Rose, Oud','Ambre, Benjoin', 50),
('5','Aurore Marine','L''air iodé du matin sur la Méditerranée, pure et vivifiante. Une fraîcheur aquatique absolument unique.', 680000, '/parfums/5.jpg', 'Aquatique', 18, 'Citron, Menthe marine','Ambergris, Algue','Musc, Sel', 75),
('6','Velours Noir','L''élégance absolue du soir, mystérieux et inoubliable. Pour ceux qui laissent une empreinte indélébile.', 1350000, '/parfums/6.jpg', 'Chypré', 3, 'Bergamote noire, Poivre','Rose noire, Cuir','Vétiver, Fève tonka', 100);
