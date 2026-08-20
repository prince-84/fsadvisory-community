async function testPage() {
    const cleanDomainName = 'villanova.community';
    const query = `?domain_name=${cleanDomainName}`;
    const res = await fetch(`http://localhost:8002/api/cms/pages${query}`);
    const pages = await res.json();
    
    let homePage = pages.find((p) => 
        (p.slug === 'home' || p.slug === 'home-page') && 
        (cleanDomainName === 'localhost' || p.domain?.domain_name === cleanDomainName)
      ) || pages.find((p) => p.slug === 'home' || p.slug === 'home-page');

    console.log("HomePage ID:", homePage.id);
    
    if (homePage?.meta_data?.featured_projects?.length) {
        const projectPromises = homePage.meta_data.featured_projects.map((id) => 
           fetch(`http://localhost:8002/api/cms/projects/${id}`).then(r => r.ok ? r.json() : null)
        );
        const projects = await Promise.all(projectPromises);
        
        console.log("Fetched projects count:", projects.length);
        
        const validProjects = projects.filter(Boolean).map(p => {
          let bedroomsStr = "";
          let areaStr = "";
          let typesStr = "";
          if (Array.isArray(p.bedrooms)) {
              // Mock logic
          } else if (typeof p.bedrooms === 'string') {
            bedroomsStr = p.bedrooms;
          }

          return {
            id: p.id,
            title: p.title,
            type: p.property_type || "Project",
            propertyTypes: typesStr,
            price: p.starting_price ? `${(p.starting_price / 1000000).toFixed(2)}M` : "On Request",
            bedrooms: bedroomsStr,
            area: areaStr,
            roi: p.attribute_tags && p.attribute_tags[0] ? p.attribute_tags[0] : "",
            tag: p.status || "Featured",
            community: p.community?.name || "Dubai Creek Harbour",
            developer: p.developer?.name || "Emaar",
            image: p.cover_image ? (p.cover_image.startsWith('http') ? p.cover_image : `http://localhost:8002${p.cover_image}`) : "https://images.unsplash.com/photo-1545324418-f1d3ac597347?auto=format&fit=crop&q=80&w=1000"
          };
        });
        
        console.log("Valid Projects:", validProjects);
    }
}

testPage().catch(console.error);
