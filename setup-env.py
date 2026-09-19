import base64, json, hmac, hashlib

secret_b64 = "9Zr1Gvrvy3I3Soi1i7KNbNhNlZ+LjHd7IC8QZ5axoel41yLizBxfqIPptniENAt+La/WbeVn1fP+UZh9Uf1v+w=="

def b64url(data):
    if isinstance(data, str): data = data.encode()
    return base64.urlsafe_b64encode(data).rstrip(b'=').decode()

def make_jwt(payload):
    h = b64url(json.dumps({"alg":"HS256","typ":"JWT"}, separators=(',',':')))
    p = b64url(json.dumps(payload, separators=(',',':')))
    msg = f"{h}.{p}"
    key = base64.b64decode(secret_b64 + "==")
    sig = hmac.new(key, msg.encode(), hashlib.sha256).digest()
    return f"{msg}.{b64url(sig)}"

anon = make_jwt({"role":"anon","iss":"supabase","ref":"rlalddiixpnlcrdoxzjj","iat":1758603175,"exp":2074179175})
service = make_jwt({"role":"service_role","iss":"supabase","ref":"rlalddiixpnlcrdoxzjj","iat":1758603175,"exp":2074179175})

with open(".env.local", "w") as f:
    f.write(f"NEXT_PUBLIC_SUPABASE_URL=https://rlalddiixpnlcrdoxzjj.supabase.co\n")
    f.write(f"NEXT_PUBLIC_SUPABASE_ANON_KEY={anon}\n")
    f.write(f"SUPABASE_SERVICE_ROLE_KEY={service}\n")
    f.write(f"NEXTAUTH_SECRET=parfums-luxe-secret-key-2026\n")
    f.write(f"ADMIN_EMAIL=admin@parfumsluxe.com\n")
    f.write(f"ADMIN_PASSWORD=Admin2026!\n")

# Also write to .env.production for Vercel
with open(".env.production", "w") as f:
    f.write(f"NEXT_PUBLIC_SUPABASE_URL=https://rlalddiixpnlcrdoxzjj.supabase.co\n")
    f.write(f"NEXT_PUBLIC_SUPABASE_ANON_KEY={anon}\n")
    f.write(f"SUPABASE_SERVICE_ROLE_KEY={service}\n")
    f.write(f"NEXTAUTH_SECRET=parfums-luxe-secret-key-2026\n")
    f.write(f"ADMIN_EMAIL=admin@parfumsluxe.com\n")
    f.write(f"ADMIN_PASSWORD=Admin2026!\n")

# Save keys to separate file for reference
with open("../.keys_backup.txt", "w") as f:
    f.write(f"ANON={anon}\nSERVICE={service}\n")

print("SUCCESS")
print(f"ANON[0:50]={anon[:50]}")
print(f"SERVICE[0:50]={service[:50]}")
