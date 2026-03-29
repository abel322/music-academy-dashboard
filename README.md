# 🎵 Music Academy Dashboard

Dashboard de gestión para academia de música desarrollado con **Next.js**, **TypeScript**, **Tailwind CSS** y **Recharts**.

## 📊 Características

- **📈 Estadísticas en tiempo real**: Estudiantes, profesores, ingresos y clases
- **📉 Gráficas interactivas**: Ingresos mensuales, distribución por instrumento, asistencia semanal
- **👥 Gestión de estudiantes**: Últimas inscripciones, niveles, instrumentos
- **👨‍🏫 Profesores**: Carga de trabajo, especialidades
- **📅 Clases programadas**: Vista de próximas clases
- **💰 Control de pagos**: Ingresos, pagos pendientes
- **📱 Diseño responsive**: Sidebar adaptable a móvil

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18+ y npm

### Instalación

1. Navega al directorio del proyecto:
```bash
cd music-academy-dashboard
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
music-academy-dashboard/
├── app/
│   ├── components/        # Componentes reutilizables
│   │   ├── StatCard.tsx      # Tarjetas de estadísticas
│   │   ├── RevenueChart.tsx  # Gráfica de ingresos
│   │   ├── InstrumentChart.tsx # Gráfica de instrumentos
│   │   ├── AttendanceChart.tsx # Gráfica de asistencia
│   │   ├── RecentStudents.tsx  # Estudiantes recientes
│   │   ├── UpcomingClasses.tsx # Próximas clases
│   │   ├── PendingPayments.tsx # Pagos pendientes
│   │   └── Sidebar.tsx         # Barra lateral de navegación
│   ├── types/            # Tipos TypeScript
│   │   └── index.ts
│   ├── lib/              # Utilidades y datos
│   │   └── data.ts       # Datos de ejemplo (mock)
│   ├── page.tsx          # Página principal del dashboard
│   ├── layout.tsx        # Layout raíz
│   └── globals.css       # Estilos globales
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Componentes del Dashboard

### Tarjetas de Estadísticas (StatCard)
- Total de estudiantes
- Total de profesores
- Clases programadas
- Ingresos mensuales
- Tasa de asistencia
- Pagos pendientes

### Gráficas (Recharts)
- **Ingresos Mensuales**: Gráfica de barras con línea de objetivos
- **Estudiantes por Instrumento**: Gráfica de pastel
- **Asistencia Semanal**: Gráfica de barras apiladas

### Paneles de Información
- Estudiantes recientes
- Próximas clases
- Pagos pendientes

## 🔌 Integración con PostgreSQL

Para conectar con una base de datos PostgreSQL real, actualiza `app/lib/data.ts`:

1. Instala el cliente de PostgreSQL:
```bash
npm install pg
```

2. Crea un archivo `.env.local`:
```
POSTGRES_URL="postgresql://user:password@localhost:5432/academia_db"
```

3. Reemplaza las funciones de datos mock con consultas reales a la base de datos.

## 📊 Modelo de Datos Sugerido (PostgreSQL)

```sql
-- Tabla estudiantes
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  instrument VARCHAR(100),
  level VARCHAR(50) CHECK (level IN ('principiante', 'intermedio', 'avanzado')),
  enrollment_date DATE DEFAULT CURRENT_DATE,
  status VARCHAR(50) DEFAULT 'active',
  teacher_id UUID REFERENCES teachers(id),
  monthly_fee DECIMAL(10,2)
);

-- Tabla profesores
CREATE TABLE teachers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  specialty TEXT[],
  active BOOLEAN DEFAULT true
);

-- Tabla clases
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  teacher_id UUID REFERENCES teachers(id),
  date DATE NOT NULL,
  time TIME NOT NULL,
  duration INTEGER DEFAULT 60,
  status VARCHAR(50) DEFAULT 'scheduled'
);

-- Tabla pagos
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  amount DECIMAL(10,2) NOT NULL,
  month VARCHAR(20),
  year INTEGER,
  paid BOOLEAN DEFAULT false,
  paid_date DATE,
  due_date DATE NOT NULL
);
```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Compila para producción
- `npm run start` - Inicia servidor de producción
- `npm run lint` - Ejecuta ESLint

## 📝 Licencia

MIT
