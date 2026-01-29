function Radio(){

const [selectPayment, setSelectpayment] = useState({})
    
const paymentMethod = [
                    {id: "UPI", info: "UPI TRANSFER Accept"},
                    {id: "Card", info: "Card Accept"},
                    {id: "COD", info: "COD Accept"}
    ]
    return (<>
    
    {paymentMethod.map((item, i) => {
    return <label key={i}>
           <input
            type="radio"
            name={item}
            value={item.id}
            checked={selectPayment.id === item.id}
            onChange={() => setSelectpayment(item)}
           />
           {item.id}
    </label>
  })}
  
<p>Payment Method: {selectPayment.id}</p>
<p>Payment Details: {selectPayment.info}</p>
    </>)
}

export default Radio