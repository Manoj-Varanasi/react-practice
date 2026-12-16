import { useState, useEffect } from "react";
export const Overview = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const asd = async () => {
      const res = await fetch('https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/9a6eca01-d2e5-4b65-bfc8-cde17f4acc3c_bidsData.json');
      const ress = await res.json();
      setData(ress);
    };
    asd();
  }, []);
  return <>
    <table>
        
        +      <thead>
            <tr><th></th></tr>
        </thead>
        <tbody>
            {data.map(packet=>(
                <tr key = {packet.id}>
                    <td></td>
                </tr>
            ))}
        </tbody>
    </table>
  </>
};
