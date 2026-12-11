(function () {
  const config = window.RONOJOY_SUPABASE;

  function encodeObjectPath(path) {
    return String(path || "").split("/").map(encodeURIComponent).join("/");
  }

  function publicImageUrl(path) {
    return config.url + "/storage/v1/object/public/" + encodeURIComponent(config.bucket) + "/" + encodeObjectPath(path);
  }

  async function load() {
    const response = await fetch(
      config.url + "/rest/v1/portfolio_items?select=id,title,client,kind,category,caption,alt_text,file_path,source_name,sort_order&is_published=eq.true&order=sort_order.asc,created_at.asc",
      { headers: { apikey: config.publishableKey }, cache: "no-store" }
    );
    if (!response.ok) throw new Error("Supabase portfolio read failed: " + response.status);
    const records = await response.json();
    return records.map(function (item) {
      return {
        id: item.id,
        title: item.title,
        client: item.client || "",
        kind: item.kind || "Design",
        category: item.category,
        desc: item.caption || "",
        alt: item.alt_text || item.title,
        sourceName: item.source_name || "",
        src: publicImageUrl(item.file_path),
      };
    });
  }

  window.RonojoyPortfolioData = {
    load: load,
    imageUrl: function (src) {
      return /^https?:\/\//i.test(String(src || "")) ? src : "public/artwork/" + src;
    },
  };
})();
