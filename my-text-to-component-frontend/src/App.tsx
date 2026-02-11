import { Button } from "./fixedComponent/Button"
import { Card } from "./fixedComponent/Card"
import { Input } from "./fixedComponent/Input"
import { Modal } from "./fixedComponent/Modal"
import { Navbar } from "./fixedComponent/Navbar"
import { Sidebar } from "./fixedComponent/Sidebar"
import { Table } from "./fixedComponent/Table"


function App() {

  return (
    <>
      <Button children="click me"/>
      <Card/>
      <Input/>
      <Navbar/>
      <Sidebar/>
      <Table/>
    </>
  )
}

export default App
