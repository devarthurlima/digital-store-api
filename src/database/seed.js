require("dotenv").config();
const bcrypt = require("bcrypt");
const { Op } = require("sequelize");
const sequelize = require("../config/database");
const {
  User,
  Category,
  Product,
  ProductImage,
  ProductOption,
} = require("../models");

const ADMIN_USER = {
  firstname: "Admin",
  surname: "Digital Store",
  email: "admin@digitalstore.com",
  password: "Admin@123",
};

const CATEGORIES = [
  { name: "Tênis", slug: "tenis", use_in_menu: true },
  { name: "Camisetas", slug: "camisetas", use_in_menu: true },
  { name: "Bonés", slug: "bones", use_in_menu: true },
  { name: "Headphones", slug: "headphones", use_in_menu: true },
  { name: "Calças", slug: "calcas", use_in_menu: true },
];

const PRODUCTS = [
  {
    enabled: true,
    name: "K-Swiss V8 - Masculino",
    slug: "k-swiss-v8-masculino",
    use_in_menu: true,
    stock: 25,
    description:
      "Tênis casual esportivo com amortecimento reforçado e cabedal respirável para uso diário.",
    price: 399.9,
    price_with_discount: 299.9,
    categorySlugs: ["tenis"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      },
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "39,40,41,42,43",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#C92071,#FFFFFF",
      },
    ],
  },
  {
    enabled: true,
    name: "Tênis Runner Air Pro",
    slug: "tenis-runner-air-pro",
    use_in_menu: true,
    stock: 18,
    description:
      "Tênis de corrida ultraleve com entressola responsiva e solado de alta aderência.",
    price: 549.9,
    price_with_discount: 449.9,
    categorySlugs: ["tenis"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "38,39,40,41,42",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#6FEEFF,#FF6969,#5E5E5E",
      },
    ],
  },
  {
    enabled: true,
    name: "Tênis Street Classic Low",
    slug: "tenis-street-classic-low",
    use_in_menu: false,
    stock: 30,
    description:
      "Design clássico urbano em material sintético premium com palmilha anatômica.",
    price: 289.9,
    price_with_discount: 239.9,
    categorySlugs: ["tenis"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "37,38,39,40,41",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#FFFFFF,#1F1F1F",
      },
    ],
  },
  {
    enabled: true,
    name: "Camiseta Oversized Essential",
    slug: "camiseta-oversized-essential",
    use_in_menu: true,
    stock: 40,
    description:
      "Camiseta 100% algodão penteado de gramatura alta com modelagem oversized confortável.",
    price: 119.9,
    price_with_discount: 89.9,
    categorySlugs: ["camisetas"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "P,M,G,GG",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#FFFFFF,#474747",
      },
    ],
  },
  {
    enabled: true,
    name: "Camiseta Dry Fit Performance",
    slug: "camiseta-dry-fit-performance",
    use_in_menu: false,
    stock: 35,
    description:
      "Tecido tecnológico com secagem rápida e proteção UV, ideal para treinos intensos.",
    price: 99.9,
    price_with_discount: 79.9,
    categorySlugs: ["camisetas"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "P,M,G,GG",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#C92071,#1F1F1F,#6D70B7",
      },
    ],
  },
  {
    enabled: true,
    name: "Boné Aba Curva Drip Classic",
    slug: "bone-aba-curva-drip-classic",
    use_in_menu: true,
    stock: 50,
    description:
      "Boné em sarja estruturada com ajuste traseiro metálico e bordado frontal minimalista.",
    price: 89.9,
    price_with_discount: 69.9,
    categorySlugs: ["bones"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#C92071,#D8E3F2",
      },
    ],
  },
  {
    enabled: true,
    name: "Headphone Bluetooth Studio ANC",
    slug: "headphone-bluetooth-studio-anc",
    use_in_menu: true,
    stock: 15,
    description:
      "Fone over-ear sem fio com cancelamento ativo de ruído e bateria de até 40 horas.",
    price: 699.9,
    price_with_discount: 549.9,
    categorySlugs: ["headphones"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#FFFFFF,#C92071",
      },
    ],
  },
  {
    enabled: true,
    name: "Calça Jogger Street Flex",
    slug: "calca-jogger-street-flex",
    use_in_menu: true,
    stock: 22,
    description:
      "Calça jogger em moletom leve com elastano, bolsos com zíper e punho ajustado.",
    price: 189.9,
    price_with_discount: 149.9,
    categorySlugs: ["calcas"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "P,M,G,GG",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#5E5E5E,#2C3E50",
      },
    ],
  },
];

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const transaction = await sequelize.transaction();

    try {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(ADMIN_USER.password, salt);

      const [admin, adminCreated] = await User.findOrCreate({
        where: { email: ADMIN_USER.email },
        defaults: {
          firstname: ADMIN_USER.firstname,
          surname: ADMIN_USER.surname,
          email: ADMIN_USER.email,
          password: hashedPassword,
        },
        transaction,
      });

      const categoryMap = new Map();
      let categoriesCreated = 0;

      for (const catData of CATEGORIES) {
        const [category, created] = await Category.findOrCreate({
          where: { slug: catData.slug },
          defaults: catData,
          transaction,
        });
        if (created) categoriesCreated += 1;
        categoryMap.set(catData.slug, category);
      }

      let productsCreated = 0;
      let imagesCreated = 0;
      let imagesRemoved = 0;
      let optionsCreated = 0;

      for (const prodData of PRODUCTS) {
        const { categorySlugs, images, options, ...productFields } = prodData;

        const [product, created] = await Product.findOrCreate({
          where: { slug: productFields.slug },
          defaults: productFields,
          transaction,
        });
        if (created) productsCreated += 1;

        const linkedCategories = categorySlugs
          .map((slug) => categoryMap.get(slug))
          .filter(Boolean);
        await product.setCategories(linkedCategories, { transaction });

        const expectedImagePaths = images.map((img) => img.path);
        imagesRemoved += await ProductImage.destroy({
          where: {
            product_id: product.id,
            path: { [Op.notIn]: expectedImagePaths },
          },
          transaction,
        });

        for (const img of images) {
          const [, imgCreated] = await ProductImage.findOrCreate({
            where: {
              product_id: product.id,
              path: img.path,
            },
            defaults: {
              product_id: product.id,
              enabled: img.enabled,
              path: img.path,
            },
            transaction,
          });
          if (imgCreated) imagesCreated += 1;
        }

        for (const opt of options) {
          const [, optCreated] = await ProductOption.findOrCreate({
            where: {
              product_id: product.id,
              title: opt.title,
            },
            defaults: {
              product_id: product.id,
              title: opt.title,
              shape: opt.shape,
              radius: opt.radius,
              type: opt.type,
              values: opt.values,
            },
            transaction,
          });
          if (optCreated) optionsCreated += 1;
        }
      }

      await transaction.commit();

      console.log("Seed concluído com sucesso!");
      console.log(
        `- Usuário admin (${admin.email}): ${adminCreated ? "criado" : "já existia"}`,
      );
      console.log(
        `- Categorias: ${categoriesCreated} criadas (${CATEGORIES.length} no catálogo seed)`,
      );
      console.log(
        `- Produtos: ${productsCreated} criados (${PRODUCTS.length} no catálogo seed)`,
      );
      console.log(
        `- Imagens: ${imagesCreated} criadas, ${imagesRemoved} obsoletas removidas | Opções: ${optionsCreated} criadas`,
      );
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    console.error("Erro ao executar seed:", error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seed();
