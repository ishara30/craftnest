import React from "react";

const servicesData = [
  {
    title: "Pottery & Clay",
    items: [
      "Pottery wheel experience",
      "Hand-building clay pots",
      "Ceramic painting",
      "Clay figurine sculpting"
    ],
    image:
      "https://cdn.shopify.com/s/files/1/0836/2769/files/hands-clay-pottery_600x600.jpg?v=1671439611"
  },
  {
    title: "Jewelry & Accessories",
    items: [
      "Bead bracelet making",
      "Necklace making",
      "Earrings & keychains",
      "Friendship bracelets",
      "Resin jewelry"
    ],
    image:
      "https://www.kernowcraft.com/cdn/shop/files/P24-26-fest-EA_festivalbox_2026_main_2000x2000_e4a7287e-94b9-4f33-bdba-2c8198f78e34.png?v=1780395578&width=600"
  },
  {
    title: "Painting & Art",
    items: [
      "Canvas painting",
      "Tote bag painting",
      "Mug painting",
      "Glass painting",
      "Mandala art"
    ],
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Fabric & Textile Crafts",
    items: [
      "Tie-dye workshops",
      "Embroidery basics",
      "Fabric painting",
      "Macramé wall hangings",
      "Crochet or knitting classes"
    ],
    image:
      "https://cdn.shopify.com/s/files/1/1552/7691/files/yayacreations_07759_fabric_craft_embroidery_--ar_169_--style__012717b7-e535-4ef4-b54b-70584bda101e_0.png?v=1715055661"
  },
  {
    title: "Paper Crafts",
    items: [
      "Scrapbooking",
      "Card making",
      "Origami",
      "Paper flowers",
      "Journal decorating"
    ],
    image:
      "https://i.pinimg.com/736x/95/7b/29/957b29310b6dfe33c051471bd9d199c1.jpg"
  },
  {
    title: "Home Décor Crafts",
    items: [
      "Pipe cleaner flower making",
      "Candle making",
      "Soap making",
      "Dreamcatchers",
      "Photo frames"
    ],
    image:
      "https://i.pinimg.com/1200x/8c/e6/c4/8ce6c4fb3e961e5ba8556199648d624c.jpg"
  },
  {
    title: "Seasonal & Festive Activities",
    items: [
      "Christmas ornaments",
      "Diwali/Tihar diyas",
      "Valentine gifts"
    ],
    image:
      "https://i.pinimg.com/736x/35/ab/69/35ab69d8c4729d00f1083c9270d28b21.jpg"
  },

  {
    title: "Basket Weaving",
    items: [
      "Basic Weaving Techniques",
      "Bamboo and Natural Fiber Weaving",
      "Decorative Patterns",
      "Traditional Nepali Weaving Styles"
    ],
    image:
      "https://scontent.fktm20-1.fna.fbcdn.net/v/t1.6435-9/155827558_745878542982244_5994508560531005511_n.jpg?stp=dst-jpg_tt6&cstp=mx1380x920&ctp=s1380x920&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=67ZTpaB65uQQ7kNvwFRfVhP&_nc_oc=AdrtgN-xnFGR43I2mwJ3Uj3Hkkeim8DiLQmjejVb73AsqiKurYy8CmFZgKJLJoVQqso&_nc_zt=23&_nc_ht=scontent.fktm20-1.fna&_nc_gid=zAixTIx3Lai4Lb2d86m4Og&_nc_ss=7b289&oh=00_Af8KrXokkPcsPv7PmHVGA6PyV99AE6DmIDmBecK_Jq2lIQ&oe=6A537142"
  },
  {
    title: "Soap Making",
    items: [
      "Natural Scented Soap",
      "Decorative Soap Art",
      "Valentine gifts Soap"
    ],
    image:
      "https://cambridgeopenacademy.com/wp-content/uploads/2022/10/Handmade-Soap-Making.jpg"
  }
];

const Services = () => {
  return (
    <div className="services-page">

      <div className="services-hero">
        <h1>Our Creative Workshops</h1>
        <p>Explore hands-on experiences designed to spark creativity</p>
      </div>

      <div className="services-grid">

        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>

            <div className="img-box">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="content">

              <h2>{service.title}</h2>

              <ul>
                {service.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Services;