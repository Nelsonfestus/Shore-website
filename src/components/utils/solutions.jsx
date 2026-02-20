import { SITE_SOLUTIONS } from '../config/siteSolutions';

/**
 * @typedef {Object} BilingualText
 * @property {string} en
 * @property {string} es
 */

/**
 * @typedef {Object} SubProduct
 * @property {string} id
 * @property {BilingualText} name
 * @property {string} [route]
 * @property {string} [anchor]
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {BilingualText} name
 * @property {BilingualText} [description]
 * @property {string} [route]
 * @property {string} [anchor]
 * @property {SubProduct[]} [subProducts]
 */

/**
 * @typedef {Object} Solution
 * @property {string} id
 * @property {BilingualText} name
 * @property {BilingualText} [description]
 * @property {string} [route]
 * @property {Product[]} products
 */

/**
 * Get a solution (pillar) by ID
 * @param {string} id
 * @returns {Solution | undefined}
 */
export function getSolutionById(id) {
  return SITE_SOLUTIONS.find(solution => solution.id === id);
}

/**
 * Get all solutions (pillars)
 * @returns {Solution[]}
 */
export function getAllPillars() {
  return SITE_SOLUTIONS;
}

/**
 * Get a specific product from a pillar
 * @param {string} pillarId
 * @param {string} productId
 * @returns {Product | undefined}
 */
export function getProductById(pillarId, productId) {
  const solution = getSolutionById(pillarId);
  if (!solution) return undefined;
  
  return solution.products.find(product => product.id === productId);
}

/**
 * Get all products for a specific pillar
 * @param {string} pillarId
 * @returns {Product[]}
 */
export function getAllProductsByPillar(pillarId) {
  const solution = getSolutionById(pillarId);
  return solution?.products || [];
}

/**
 * Get a specific sub-product from a product within a pillar
 * @param {string} pillarId
 * @param {string} productId
 * @param {string} subProductId
 * @returns {SubProduct | undefined}
 */
export function getSubProductById(pillarId, productId, subProductId) {
  const product = getProductById(pillarId, productId);
  if (!product || !product.subProducts) return undefined;
  
  return product.subProducts.find(subProduct => subProduct.id === subProductId);
}

/**
 * Get all sub-products for a specific product within a pillar
 * @param {string} pillarId
 * @param {string} productId
 * @returns {SubProduct[]}
 */
export function getAllSubProducts(pillarId, productId) {
  const product = getProductById(pillarId, productId);
  return product?.subProducts || [];
}

/**
 * Find a solution by route
 * @param {string} route
 * @returns {Solution | undefined}
 */
export function getSolutionByRoute(route) {
  return SITE_SOLUTIONS.find(solution => solution.route === route);
}

/**
 * Find a product by route across all pillars
 * @param {string} route
 * @returns {{solution: Solution, product: Product} | undefined}
 */
export function getProductByRoute(route) {
  for (const solution of SITE_SOLUTIONS) {
    const product = solution.products.find(p => p.route === route);
    if (product) {
      return { solution, product };
    }
  }
  return undefined;
}

/**
 * Find a sub-product by route across all pillars and products
 * @param {string} route
 * @returns {{solution: Solution, product: Product, subProduct: SubProduct} | undefined}
 */
export function getSubProductByRoute(route) {
  for (const solution of SITE_SOLUTIONS) {
    for (const product of solution.products) {
      if (product.subProducts) {
        const subProduct = product.subProducts.find(sp => sp.route === route);
        if (subProduct) {
          return { solution, product, subProduct };
        }
      }
    }
  }
  return undefined;
}

/**
 * Get breadcrumb trail for a sub-product
 * @param {string} pillarId
 * @param {string} [productId]
 * @param {string} [subProductId]
 * @returns {{solution: Solution, product?: Product, subProduct?: SubProduct} | undefined}
 */
export function getBreadcrumbs(pillarId, productId, subProductId) {
  const solution = getSolutionById(pillarId);
  if (!solution) return undefined;

  if (!productId) {
    return { solution };
  }

  const product = getProductById(pillarId, productId);
  if (!product) return { solution };

  if (!subProductId) {
    return { solution, product };
  }

  const subProduct = getSubProductById(pillarId, productId, subProductId);
  return { solution, product, subProduct };
}