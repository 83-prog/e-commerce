import React from 'react'
import { Banner } from './Banner'
import { Itemvalue } from '../Items/Itemvalue'
import { Offers } from '../offers/Offers'
import { NewCollections } from '../NewCollection/NewCollections'
import { NewsLetter } from '../NewsLetter/NewsLetter'
import { Footer } from '../Footer/Footer'

export const Home = () => {
  return (
    <>
  <Banner/>
  <Itemvalue/>
  <Offers/>
  <NewCollections/>
  <NewsLetter/>
  {/* <Footer/> */}
    </>
  )
}
