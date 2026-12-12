require("dotenv").config();
const bcrypt = require("bcrypt");
const { DataTypes, Op } = require("sequelize");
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
  { name: "Camisas", slug: "camisas", use_in_menu: true },
  { name: "Calças", slug: "calcas", use_in_menu: true },
  { name: "Bonés", slug: "bones", use_in_menu: true },
  { name: "Headphones", slug: "headphones", use_in_menu: true },
];

const LEGACY_CATEGORY_SLUGS = ["camisetas"];

const LEGACY_PRODUCT_SLUGS = [
  "k-swiss-v8-masculino",
  "tenis-runner-air-pro",
  "tenis-street-classic-low",
  "camiseta-oversized-essential",
  "camiseta-dry-fit-performance",
  "bone-aba-curva-drip-classic",
  "headphone-bluetooth-studio-anc",
  "calca-jogger-street-flex",
];

const SNEAKER_IMAGES = {
  redNike:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&auto=format&fit=crop",
  pastelForce:
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=85&auto=format&fit=crop",
  whiteReact:
    "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=900&q=85&auto=format&fit=crop",
  vansStreet:
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&auto=format&fit=crop",
  blueAirMax:
    "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=900&q=85&auto=format&fit=crop",
  orangeRunner:
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&auto=format&fit=crop",
  pumaWhite:
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900&q=85&auto=format&fit=crop",
  tanUtility:
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85&auto=format&fit=crop",
};

const ALL_SNEAKER_LIST = Object.values(SNEAKER_IMAGES);

function buildSneakerGallery(primary) {
  return [primary, ...ALL_SNEAKER_LIST.filter((url) => url !== primary)]
    .slice(0, 5)
    .map((path) => ({ enabled: true, path }));
}

const PRODUCTS = [
  {
    enabled: true,
    name: "Nike Free Run - Masculino",
    slug: "nike-free-run-masculino",
    use_in_menu: true,
    gender: "Masculino",
    stock: 25,
    description:
      "Tênis de corrida leve com cabedal em malha respirável e amortecimento responsivo para treinos diários.",
    price: 299.9,
    price_with_discount: 219.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.redNike),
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
        values: "#D62828,#1F1F1F,#FFFFFF",
      },
    ],
  },
  {
    enabled: true,
    name: "Nike Air Force Shadow - Feminino",
    slug: "nike-air-force-shadow-feminino",
    use_in_menu: true,
    gender: "Feminino",
    stock: 22,
    description:
      "Visual contemporâneo em tons pastel com entressola elevada e máximo conforto para o dia a dia.",
    price: 349.9,
    price_with_discount: 279.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.pastelForce),
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "35,36,37,38,39",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#F7C8E0,#C5B4E3,#FFF1A8",
      },
    ],
  },
  {
    enabled: true,
    name: "Nike Air Force React - Casual",
    slug: "nike-air-force-react-casual",
    use_in_menu: true,
    gender: "Masculino",
    stock: 28,
    description:
      "Silhueta icônica em branco com detalhes contrastantes e tecnologia React de alta absorção de impacto.",
    price: 329.9,
    price_with_discount: 329.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.whiteReact),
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
        values: "#FFFFFF,#1F1F1F,#E63946",
      },
    ],
  },
  {
    enabled: true,
    name: "Vans Old Skool - Street",
    slug: "vans-old-skool-street",
    use_in_menu: true,
    gender: "Unisex",
    stock: 30,
    description:
      "Clássico do streetwear em camurça e lona resistente com solado vulcanizado de alta aderência.",
    price: 259.9,
    price_with_discount: 199.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.vansStreet),
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "37,38,39,40,41,42",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#6A1B2A,#1F1F1F,#FFFFFF",
      },
    ],
  },
  {
    enabled: true,
    name: "Nike Air Max 90 - Sport",
    slug: "nike-air-max-90-sport",
    use_in_menu: true,
    gender: "Masculino",
    stock: 18,
    description:
      "Unidade de ar visível no calcanhar e design marcante para performance esportiva e uso urbano.",
    price: 389.9,
    price_with_discount: 299.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.blueAirMax),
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
        values: "#5C6BFF,#1F1F1F,#FFFFFF",
      },
    ],
  },
  {
    enabled: true,
    name: "Nike Air Max 1 - Runner",
    slug: "nike-air-max-1-runner",
    use_in_menu: true,
    gender: "Feminino",
    stock: 20,
    description:
      "Combinação leve de tela perfurada e recortes em laranja vibrante para caminhadas e corridas leves.",
    price: 369.9,
    price_with_discount: 289.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.orangeRunner),
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "37,38,39,40,41,42",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#FF5E3A,#FFFFFF,#5D5D5D",
      },
    ],
  },
  {
    enabled: true,
    name: "Puma Smash Classic White",
    slug: "puma-smash-classic-white",
    use_in_menu: false,
    gender: "Unisex",
    stock: 35,
    description:
      "Modelo minimalista em branco com perfurações laterais, palmilha macia e versatilidade total.",
    price: 249.9,
    price_with_discount: 189.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.pumaWhite),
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
        values: "#FFFFFF,#1F1F1F",
      },
    ],
  },
  {
    enabled: true,
    name: "Nike Air Force Utility - Caramelo",
    slug: "nike-air-force-utility-caramelo",
    use_in_menu: false,
    gender: "Masculino",
    stock: 15,
    description:
      "Acabamento em nobuck caramelo e tecido reforçado, ideal para compor looks urbanos robustos.",
    price: 319.9,
    price_with_discount: 319.9,
    categorySlugs: ["tenis"],
    images: buildSneakerGallery(SNEAKER_IMAGES.tanUtility),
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
        values: "#B67B43,#1F1F1F,#FFFFFF",
      },
    ],
  },
  {
    enabled: true,
    name: "Camisa Drop Supreme",
    slug: "camisa-drop-supreme",
    use_in_menu: true,
    gender: "Unisex",
    stock: 40,
    description:
      "Camiseta streetwear em algodão encorpado com modelagem reta, gola reforçada e caimento confortável.",
    price: 189.9,
    price_with_discount: 139.9,
    categorySlugs: ["camisas"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85&auto=format&fit=crop",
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
        values: "#1F1F1F,#474747,#FFFFFF",
      },
    ],
  },
  {
    enabled: true,
    name: "Calça Jogger Urban",
    slug: "calca-jogger-urban",
    use_in_menu: true,
    gender: "Unisex",
    stock: 26,
    description:
      "Calça jeans/urban de corte reto com tecido resistente e conforto ideal para o dia a dia.",
    price: 239.9,
    price_with_discount: 189.9,
    categorySlugs: ["calcas"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&auto=format&fit=crop",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "38,40,42,44",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#3B5998,#5D5D5D",
      },
    ],
  },
  {
    enabled: true,
    name: "Boné Street Classic",
    slug: "bone-street-classic",
    use_in_menu: true,
    gender: "Unisex",
    stock: 50,
    description:
      "Boné trucker estruturado com aba curva, painel traseiro respirável e fecho ajustável.",
    price: 119.9,
    price_with_discount: 89.9,
    categorySlugs: ["bones"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&q=85&auto=format&fit=crop",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "Único",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#FFFFFF,#1F1F1F,#C92071",
      },
    ],
  },
  {
    enabled: true,
    name: "Headphone Beats Bass",
    slug: "headphone-beats-bass",
    use_in_menu: true,
    gender: "Unisex",
    stock: 16,
    description:
      "Headphone over-ear com graves potentes, isolamento acústico e bateria de longa duração.",
    price: 499.9,
    price_with_discount: 349.9,
    categorySlugs: ["headphones"],
    images: [
      {
        enabled: true,
        path: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85&auto=format&fit=crop",
      },
    ],
    options: [
      {
        title: "Tamanho",
        shape: "square",
        radius: 4,
        type: "text",
        values: "Único",
      },
      {
        title: "Cor",
        shape: "circle",
        radius: 0,
        type: "color",
        values: "#1F1F1F,#5D5D5D",
      },
    ],
  },
];

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const queryInterface = sequelize.getQueryInterface();
    const productsTable = await queryInterface.describeTable("products");
    if (!productsTable.gender) {
      await queryInterface.addColumn("products", "gender", {
        type: DataTypes.ENUM("Masculino", "Feminino", "Unisex"),
        defaultValue: "Unisex",
        allowNull: true,
      });
    }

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

      const productsRemoved = await Product.destroy({
        where: { slug: { [Op.in]: LEGACY_PRODUCT_SLUGS } },
        transaction,
      });

      const categoriesRemoved = await Category.destroy({
        where: { slug: { [Op.in]: LEGACY_CATEGORY_SLUGS } },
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
        if (created) {
          categoriesCreated += 1;
        } else if (
          category.name !== catData.name ||
          category.use_in_menu !== catData.use_in_menu
        ) {
          await category.update(catData, { transaction });
        }
        categoryMap.set(catData.slug, category);
      }

      let productsCreated = 0;
      let imagesCreated = 0;
      let imagesRemoved = 0;
      let optionsCreated = 0;
      let optionsRemoved = 0;

      for (const prodData of PRODUCTS) {
        const { categorySlugs, images, options, ...productFields } = prodData;

        const [product, created] = await Product.findOrCreate({
          where: { slug: productFields.slug },
          defaults: productFields,
          transaction,
        });
        if (created) {
          productsCreated += 1;
        } else {
          await product.update(productFields, { transaction });
        }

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

        const expectedOptionTitles = options.map((opt) => opt.title);
        optionsRemoved += await ProductOption.destroy({
          where: {
            product_id: product.id,
            title: { [Op.notIn]: expectedOptionTitles },
          },
          transaction,
        });

        for (const opt of options) {
          const [optionRecord, optCreated] = await ProductOption.findOrCreate({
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
          if (optCreated) {
            optionsCreated += 1;
          } else {
            await optionRecord.update(
              {
                shape: opt.shape,
                radius: opt.radius,
                type: opt.type,
                values: opt.values,
              },
              { transaction },
            );
          }
        }
      }

      await transaction.commit();

      console.log("Seed concluído com sucesso!");
      console.log(
        `- Usuário admin (${admin.email}): ${adminCreated ? "criado" : "já existia"}`,
      );
      console.log(
        `- Categorias: ${categoriesCreated} criadas, ${categoriesRemoved} legadas removidas (${CATEGORIES.length} no catálogo seed)`,
      );
      console.log(
        `- Produtos: ${productsCreated} criados, ${productsRemoved} legados removidos (${PRODUCTS.length} no catálogo seed)`,
      );
      console.log(
        `- Imagens: ${imagesCreated} criadas, ${imagesRemoved} obsoletas removidas | Opções: ${optionsCreated} criadas, ${optionsRemoved} obsoletas removidas`,
      );
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    console.error("Erro ao executar seed:", error.message || error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seed();
