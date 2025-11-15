import axios from "axios";
import { useEffect, useState } from "react";

const useCustomQuery = (url) => {
    const [data, setData] = useState([]);
    const [loader, setLoader] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getData = async () => {
            try {
                setLoader(true);
                setError(null);

                const res = await axios.get(url);
                setData(res.data);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoader(false);
            }
        };

        if (url) {
            getData();
        }
    }, [url]);

    return [data, error, loader];
};

export default useCustomQuery;
