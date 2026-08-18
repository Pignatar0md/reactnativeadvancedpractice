import SearchableList, { Item } from "@/components/SearchableList";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function productsScreen() {
  const [products, setProducts] = useState<Item[]>([])

  useEffect(() => {
    void (async () => {
      const someProducts = await getProducts();
      setProducts(someProducts);
    })();
  }, []);

  async function getProducts(): Promise<Item[]> {
    const productsData = await fetch('https://dummyjson.com/products');
    if (!productsData.ok) {
      return [];
    }

    const data: {
      products: { id: number; title: string; category: string; price: number }[];
    } = await productsData.json();

    return data.products.map((product) => ({
      id: String(product.id),
      title: product.title,
      category: product.category,
      price: product.price,
    }));
  }

  return (
    <View style={styles.container}>
      <SearchableList data={products} />
    </View>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
