import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import SectionMain from "../components/SectionMain"
import Deals from '../components/Deals'
import SourceNow from '../components/SourceNow'
import SectionInquiry from '../components/SectionInquiry'
import RecommendedItems from '../components/RecommendedItems'
import Subscribe from '../components/Subscribe'
import Services from '../components/Services'
import SuppliersRegion from '../components/SuppliersRegion'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'
import { productsByCategoryApi } from '../services/ProductApi'
const MainPage = () => {
  const [isSideBarOpen, setIsSidebarOpen] = useState(false)
  const [source1,setSource1]=useState([]);
  const [source2,setSource2]=useState([]);
  const fullNav=true
  // getting items for source now
  useEffect(()=>{
    const fetch=async()=>{
     try {
       const res1=await productsByCategoryApi("Home and Outdoors");
       setSource1(res1.data)
      const res2=await productsByCategoryApi("electronics");
      setSource2(res2.data)
       setSource1(Array.isArray(res1.data) ? res1.data : []);
    setSource2(Array.isArray(res2.data) ? res2.data : []);
     } catch (error) {
      console.error('error: ',error)
     }
    }
    fetch();
  },[])
  useEffect(()=>{
    console.log("source1: ",source1)
    console.log("source2: ",source2)
  },[source1,source2])
  return (
    <div className='space-y-4  min-h-screen'>
      <div className='bg-white w-full'>
        <Navbar isSideBarOpen={isSideBarOpen}
          onMenuClick={() => setIsSidebarOpen(!isSideBarOpen)} 
          fullNav={fullNav}/>
      </div>
      <SideBar isSideBarOpen={isSideBarOpen}
        toggleSidebar={()=>{setIsSidebarOpen(!isSideBarOpen)}} />
      <SectionMain />
      <Deals />
      <SourceNow title={"Sports"} items={source1} />
      <SourceNow title={"Toys"}  items={source2}/>
      <SectionInquiry />
      <RecommendedItems />
      <Services />
      <SuppliersRegion />
      <Subscribe />
      <Footer />
    </div>
  )
}

export default MainPage