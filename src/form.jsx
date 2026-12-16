import { useState } from "react";
const Form = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  return (
    <div>
      {step == 1 && (
        <>
          <input
            onChange={(e) =>
              setData((val) => ({ ...val, firstName: e.target.value }))
            }
            value={data.firstName}
            placeholder="firstname"
          />
          <input
            onChange={(e) =>
              setData((val) => ({ ...val, lastName: e.target.value }))
            }
            value={data.lastName}
            placeholder="lastname"
          />
          <button onClick={() => setStep(2)}>Next</button>
        </>
      )}
      {step == 2 && (
        <>
          <input
            onChange={(e) =>
              setData((val) => ({ ...val, email: e.target.value }))
            }
            value={data.email}
            placeholder="email"
          />
          <input
            onChange={(e) =>
              setData((val) => ({ ...val, phone: e.target.value }))
            }
            value={data.phone}
            placeholder="phone"
            type="number"
          />
          <button onClick={() => setStep(1)}>Prev</button>
          <button onClick={() => setStep(3)}>Next</button>
        </>
      )}
      {step == 3 && (
        <>
          <h3>Check your information, if not go to prev step bro</h3>
          <button onClick={() => setStep(2)}>Prev</button>
        </>
      )}
    </div>
  );
};
export default Form;
