/*
testing stack

mocha
chai
jsdom
super tests


*/






/*

const { assert } = require('chai');
const { createProduct } = require('../backend/services/productService'); 
const client = require('../backend/database');

const request = require('supertest');
const app = require('../backend/app');




describe('createProduct', () => {
    it('crea el producto de forma correcta', async () => {
        client.query = fakeCreateProduct('success');
        const result = await createProduct('aliasExistente', 'Título', 100, 'Descripción');
        assert.deepEqual(result, { mensaje: 'Product created with success' });


    });

    it('usuario no existente', async () => {
        client.query = fakeCreateProduct('no_user');
        try {
            await createProduct('aliasInexistente', 'Título', 100, 'Descripción');
            assert.fail('Debió lanzar error USER_NOT_EXISTS');
        } catch (err) {
            assert.equal(err.code, 'USER_NOT_EXISTS');
        }
        
    });

    it('debería lanzar error con code DB_ERROR si falla el query', async () => {
        client.query = fakeCreateProduct('db_error');
        
        try{
            await createProduct('aliasInexistente', 'Título', 100, 'Descripción');
            assert.fail('Debió lanzar error DB_ERROR');
        } catch(e){
            assert.equal(e.code, 'DB_ERROR');
        }

    });
});



function fakeCreateProduct(type = 'success') {
  if(type === 'success') {
    return async (query, params) => {
      if(query.startsWith('SELECT id FROM users')) {
        return { rows: [{ id: 1 }] }; // simula usuario existente
      } else {
        return { rows: [] }; // simula INSERT
      }
    };
  } else if(type === 'no_user') {
    return async () => ({ rows: [] });
  } else { // DB error
    return async () => { throw new Error('falló la DB'); };
  }
}


////////////////////////////checkpoint - ahora hacemos tests con supertest





describe('GET /product/products', () => {
  it('debería devolver productos', async () => {
    client.query = async () => ({ rows: [{ id: 1, name: 'producto fake' }] });
    const res = await request(app).get('/product/api/products');
    console.log(res.body); // imprime [{ id: 1, name: 'producto fake' }]
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, [{ id: 1, name: 'producto fake' }]);
  });
});



*/




















