import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import TabItem from './TabItem'
import ThemeOption from './ThemeOption'

const themesTab = [
    {
        tabId: 'valentines',
        image: assets.valentinsDay,

    },
    {
        tabId: 'wedding',
        image: assets.wedding
    },
    {
        tabId: 'bestwishes',
        image: assets.bestwishes
    }
]

const themeOptions = [
    {
        themeId: 'valentines1',
        category: 'valentines',
        image: assets.valentines1
    },
    {
        themeId: 'valentines2',
        category: 'valentines',
        image: assets.valentines2
    },
    {
        themeId: 'valentines3',
        category: 'valentines',
        image: assets.valentines3
    },
    {
        themeId: 'valentines4',
        category: 'valentines',
        image: assets.valentines4
    },
    {
        themeId: 'wedding1',
        category: 'wedding',
        image: assets.wedding1
    },

    {
        themeId: 'wedding2',
        category: 'wedding',
        image: assets.wedding2
    },

    {
        themeId: 'wedding3',
        category: 'wedding',
        image: assets.wedding3
    },

    {
        themeId: 'wedding4',
        category: 'wedding',
        image: assets.wedding4
    },

    {
        themeId: 'bestwishes1',
        category: 'bestwishes',
        image: assets.bestwishes1
    },
    {
        themeId: 'bestwishes2',
        category: 'bestwishes',
        image: assets.bestwishes2
    },
    {
        themeId: 'bestwishes3',
        category: 'bestwishes',
        image: assets.bestwishes3
    },
    {
        themeId: 'bestwishes4',
        category: 'bestwishes',
        image: assets.bestwishes4
    },
    

]

const CardOptions = ({name, image}) => {
    const [currentThemeTab, setCurrentThemeTab] = useState(themesTab[0]?.tabId)
    const [currentTheme, setCurrentTheme ] = useState(themeOptions[0]?.themeId)


    const filteredTheme = themeOptions.filter((each)=>each.category === currentThemeTab)

    const themeImage = themeOptions.find((each)=>each.themeId === currentTheme)
    console.log(themeImage);
    
  return (
    <div className='grid sm:grid-cols-2 p-2'>
      <div className='order-2 sm:order-1'>
        <p className='font-bold p-2 mt-3'>Personalise your gift Card</p>

        <div className='relative border border-dashed p-2 m-2'>
            <p className='absolute top-0 left-0'>Preview</p>
            <img src={themeImage?.image} className='w-full h-1/2' alt="" />
            <p>Hi Receiver</p>
            <p>{`You have recieved ${name}`}</p>
            <p className='font-style: italic'>YOUR MESSAGE WILL APPEAR HERE</p>
            <div className='grid grid-cols-2 mt-3'>
                <div>
                    <img src={image} alt="" />
                    <p className='text-xs text-amber-400'>Validity: xx xxxx</p>
                </div>
                <div className='ml-4'>
                    <h1 className='font-bold text-2xl'>₹0.00</h1>
                    <p className='font-bold'>Card Number</p>
                    <p className='font-bold'>xxxxxxxxxxxxxxxx</p>
                    <p className='font-bold'>Pin</p>
                    <p className='font-bold'>xxxxxx</p>
                </div>
            </div>
            
        </div>
      </div>
      <div className='order-1 sm:order-2 m-4'>
        <p>Choose Theme - {currentThemeTab} themes</p>
        <div className='flex gap-2 mt-4'>
            {
            themesTab.map((item, index)=>(
                <TabItem key={index} tabId={item.tabId}  image={item.image} isActive={currentThemeTab === item.tabId}
             onSelect={setCurrentThemeTab}/>
            ))
        }
        </div>
        
        <div className='flex gap-2 mt-4 flex-wrap'>
            {
            filteredTheme.map((item, index)=>(
                <ThemeOption key={index} themeId={item.themeId}  image={item.image} isActive={currentTheme === item.themeId} onSelect={setCurrentTheme} />
            ))
        }
        </div>    
      </div>
      

    </div>
  )
}

export default CardOptions
