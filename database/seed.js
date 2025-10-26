import { fakerES_MX as faker } from '@faker-js/faker'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
)

const seedProductos = async (num) => {
  const productos = []

  const logError = (tablaName, error) => {
    console.error(`Ha ocurrido un error en la tabla '${tablaName}' con código: ${error.message}`)
    process.exit(1)
  }

  const mensaje = (stepMessage) => {
    console.log(stepMessage)
  }

  for (let i = 0; i < num; i++) {
    productos.push({
      nombre: faker.commerce.productName(),
      descripcion: faker.commerce.productDescription(),
      precio: parseFloat(faker.commerce.price({ min: 10, max: 500 })),
      categoria: faker.commerce.department(),
      imagen: faker.image.urlLoremFlickr({ category: 'product', width: 400, height: 400 }),
      created_at: faker.date.past(),
    })
  }

  const { data, error } = await supabase.from('productos').insert(productos).select('id')

  if (error) return logError('productos', error)

  mensaje('Productos enviados correctamente ✅')
  return data
}


const envioData = async (cantidad) => {
  await seedProductos(cantidad)
}


const cantidad = 10
envioData(cantidad)