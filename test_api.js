// Usando fetch nativo de Node.js

const BASE_URL = 'http://localhost:5000';

async function runTests() {
    console.log('🚀 Iniciando pruebas de API...\n');

    try {
        // Test Root
        console.log('1. Probando endpoint raíz...');
        const rootRes = await fetch(`${BASE_URL}/`);
        const rootData = await rootRes.text();
        console.log(`   Resultado: ${rootData}`);

        // Test Categorías
        console.log('\n2. Probando obtención de categorías...');
        const catRes = await fetch(`${BASE_URL}/api/categories`);
        const catData = await catRes.json();
        console.log(`   Resultado: Se encontraron ${catData.length || 0} categorías.`);

        // Test Productos
        console.log('\n3. Probando obtención de productos...');
        const prodRes = await fetch(`${BASE_URL}/api/products`);
        const prodData = await prodRes.json();
        console.log(`   Resultado: Se encontraron ${prodData.length || 0} productos.`);

        console.log('\n✅ Pruebas básicas completadas con éxito.');
    } catch (error) {
        console.error('\n❌ Error durante las pruebas. ¿Está el servidor corriendo en el puerto 5000?');
        console.error(`Detalle: ${error.message}`);
    }
}

runTests();
