import { addProductsToBoxInitialState } from "@/data/formInitialStates";
import { testNumber } from "@/helpers/helpersForm";
import { GetFreeProducts, ResetGetFreeProducts } from "@/redux/actions/products/productsActions";
import { Button, IconButton, Input, Spinner, Typography } from "@material-tailwind/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Select from 'react-select';
import BoxProductsTable from "./BoxProductsTable";
import { IoReload } from "react-icons/io5";

const BoxProducts = ({ box, setBox }) => {

    const dispatch = useDispatch();
    const languaje = useSelector(state => state.languaje)
    const selectStyle = useSelector(state => state.selectStyle)
    const { isLoading, freeProducts } = useSelector(state => state.productControl)
    const { nameList } = useSelector(state => state.productControl);

    const [addProductForm, setAddProductForm] = useState(addProductsToBoxInitialState)
    const [productsOption, setProductsOptions] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null)

    useEffect(() => {
        dispatch(ResetGetFreeProducts())
    }, [])

    useEffect(() => {
        if (!selectedProduct?.id) return;

        const newCongif = {
            ...addProductForm,
            id: selectedProduct.id
        }
        setAddProductForm(newCongif)

        dispatch(GetFreeProducts(selectedProduct?.id))
    }, [selectedProduct])


    useEffect(() => {
        const newNameList = cookList(nameList)
        const newArray = newNameList.filter(product => !box.products.find(boxProduct => boxProduct?.id === product?.id))
        setProductsOptions(newArray);
    }, [box.products])

    useEffect(() => {
        const newArray = cookList(nameList)
        setProductsOptions(newArray);
    }, [nameList])

    const cookList = list => list.map(product => ({
        ...product,
        value: product.id,
        label: product.name ? `#${product.id} ${product.name.replaceAll('@', ' ')}` : ' ',
    }))

    const handlerEnter = () => {
        console.log(addProductForm)
    }

    const handleBoxToCreateReady = form => {
        const { boxToCreate } = form;

        if (!boxToCreate
            || 0 >= boxToCreate
            || !testNumber(boxToCreate)
        ) return true;

        return false
    }

    const handleProductReady = (form, freePAmmount, formBox) => {
        const { ammount } = form;

        if (!ammount
            || !testNumber(ammount)
            || freePAmmount < parseInt(ammount) * parseInt(formBox.boxToCreate)
        ) return true;

        return false
    }

    const handleAddProduct = (form, box, setBox, setAddProductForm, productsOption) => {

        let selectedProduct = productsOption.find(product => product?.id === form?.id);
        if (!selectedProduct) return;

        selectedProduct.ammount = parseInt(form.ammount)

        let newConfig = {
            ...box,
            products: [...box.products, ...[selectedProduct]]
        };

        setBox(newConfig);
        setAddProductForm(addProductsToBoxInitialState)
        setSelectedProduct(null)
        dispatch(ResetGetFreeProducts())
    }

    return (
        <>
            <fieldset>

                <legend className="text-indigo-900 w-full  mb-4">
                    {languaje.value === 'En' ? 'Products' : 'Productos'}
                </legend>

                <div className="flex flex-col items-center md:flex-row justify-center gap-2 lg:justify-start lg:items-baseline lg:gap-10">

                    <div className="flex w-full md:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                        <div className="flex flex-col w-full">
                            <div className="w-full flex items-center gap-2">

                                <Input
                                    size="lg"
                                    type="number"
                                    label={languaje.value === 'En' ? 'Boxes to create' : 'Cajas a crear'}
                                    onChange={e => setBox({ ...box, boxToCreate: e.target.value })}
                                    value={box.boxToCreate}
                                    success={!handleBoxToCreateReady(box)}
                                    error={handleBoxToCreateReady(box)}
                                    disabled={box.products.length > 0}
                                />
                            </div>
                            <Typography color="red" variant="small" className="h-4">
                                {
                                    !handleBoxToCreateReady(box)
                                        ? ''
                                        : languaje.value === 'En'
                                            ? 'The quantity of products is mandatory and must be an integer'
                                            : 'La cantidad de productos es obligatoria y debe ser un número entero'
                                }
                            </Typography>
                        </div>
                        <div className="flex flex-col w-full">

                            <div className="flex flex-row gap-2">
                                <Select
                                    onChange={e => setSelectedProduct(e)}
                                    placeholder={`${languaje.value === 'En' ? 'Product' : 'Producto'}`}
                                    options={productsOption}
                                    className={selectStyle}
                                    value={selectedProduct}
                                />
                                <IconButton disabled={isLoading.getFreeProducts || !selectedProduct} className="h-9/10 bg-indigo-900" onClick={() => dispatch(GetFreeProducts(selectedProduct?.id))} >
                                    <IoReload />
                                </IconButton>
                            </div>
                                <div className=" w-full p-6 mt-6 flex items-center justify-center rounded-2xl border-2 border-blue-gray-200 bg-blue-gray-50/40 transition ">
                                    {selectedProduct?<img
                                        src={selectedProduct.imageProduct}
                                        alt={selectedProduct.name}
                                        className=" w-64 h-64 object-contain drop-shadow-sm transition-transform hover:scale-105"/>
                                        :
                                        <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={2}
                                        stroke="currentColor"
                                        className="w-64 h-64 object-contain drop-shadow-sm transition-transform hover:scale-105 text-gray-500"
                                        >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                                        />
                                        </svg>}
                                </div>

                            <div className="flex flex-row w-full justify-left items-center gap-4  mx-5 ">
                                <Typography variant='h6' className='text-indigo-900'>
                                    Piezas disponibles:
                                </Typography>
                                <Typography className=" text-xl font-bold text-indigo-900 h-16 flex items-center justify-center ">

                                    {
                                        isLoading.getFreeProducts
                                            ? (
                                                <Spinner color="indigo" />
                                            )
                                            : freeProducts
                                                ? freeProducts?.products
                                                : ''
                                    }
                                </Typography>
                            </div>
                        </div>

                    </div>

                    <div className="flex w-full md:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                        <div className="flex flex-col w-full">
                            <Input
                                size="lg"
                                label={languaje.value === 'En' ? 'Pieces' : 'Número de piezas x caja'}

                                type="number"
                                error={handleProductReady(addProductForm, freeProducts?.products || 0, box)}
                                success={!handleProductReady(addProductForm, freeProducts?.products || 0, box)}
                                name="ammount" onKeyDown={() => handlerEnter()}
                                onChange={e => setAddProductForm({ ...addProductForm, ammount: e.target.value })}
                                value={addProductForm.ammount}
                            />

                            <Typography color="red" variant="small" >
                                {
                                    !handleProductReady(addProductForm, freeProducts?.products || 0, box)
                                        ? ''
                                        : languaje.value === 'En'
                                            ? 'The quantity of products is mandatory and must be an integer'
                                            : 'La cantidad de productos es obligatoria y debe ser un número entero'
                                }
                            </Typography>
                        </div>
                        <div className="flex flex-col w-full">
                            <Typography variant="lead" className="text-lg text-indigo-900 w-full ">
                                X {box.boxToCreate || 0} cajas = {box.boxToCreate * addProductForm.ammount || 0} piezas
                            </Typography>

                        </div>
                        <div className="flex flex-col w-full">
                            <Button className=" bg-indigo-900 text-indigo-50    
                 hover:bg-pink-900 hover:text-pink-50
                 transition-all duration-300"
                                disabled={handleProductReady(addProductForm, freeProducts?.products || 0, box) || handleBoxToCreateReady(box)}
                                onClick={() => handleAddProduct(addProductForm, box, setBox, setAddProductForm, productsOption)}
                            >
                                agregar
                            </Button>
                        </div>
                    </div>
                </div>


            </fieldset>
            <BoxProductsTable products={box?.products || []} box={box} setBox={setBox} />
        </>
    )
}

BoxProducts.propTypes = {
    box: PropTypes.object.isRequired,
    setBox: PropTypes.func.isRequired,
}

export default BoxProducts
