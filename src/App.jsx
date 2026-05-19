import styles from './App.module.css'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <div clasName={styles.app}>
      <Header />

      <main className={styles.main}>
        <h1 className={styles.sectionTitle}>Hello React</h1>
      </main>

      <Footer />
    </div>
  )
}

export default App
