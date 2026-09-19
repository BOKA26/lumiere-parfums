import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";
import HomeClient from "@/components/HomeClient";

async function getFeaturedProducts(): Promise<Product[]> {
  const { data } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(6);
  return data || [];
}

export default async function Home() {
  const products = await getFeaturedProducts();
  return <HomeClient products={products} />;
}
