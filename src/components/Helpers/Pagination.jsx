
import { IconButton, Typography } from "@material-tailwind/react";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";
import { useNavigate, useSearchParams } from "react-router-dom";
 
export function Pagination({lastPage = 1, currentPage}) {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const languaje = useSelector(state => state.languaje);

    const [ready, setReady] = useState(false);
    const [active, setActive] = useState(1);

    useEffect(()=>{
        setReady(true);
        return () => setReady(false);
    },[])

    useEffect(()=>{
        if(!ready || !currentPage) return;
        setActive(parseInt(currentPage));
    },[ready, currentPage])
    
    useEffect(()=>{
        if(!ready) return;
        const search = new URLSearchParams(searchParams);
        const searchPage = search.get('page');        
        
        if(searchPage === active || active === currentPage) return;

        search.set('page', active);

        // if(active === 1 && parseInt(searchPage) !== 2) return;

        navigate(`?${search.toString()}`)
    },[active, ready])
    
    const next = () => {
        if (active === lastPage) return;
    
        setActive(active + 1);
    };
    
    const prev = () => {
        if (active === 1) return;
        setActive(active - 1);
  };
 
  return (
    <div className="flex items-center gap-8">
      <IconButton
        size="sm"
        variant="outlined"
        color="indigo"
        onClick={prev}
        disabled={active === 1}
      >
        <ArrowLeftIcon strokeWidth={2} className="h-4 w-4" />
      </IconButton>
      <Typography color="gray" className="font-normal">
        {languaje.value === "En" ? "Page " : "Página "} 
        <strong className="text-gray-900">{active}</strong> {languaje.value === "En" ? "of" : "de"}{" "}
        <strong className="text-gray-900">{lastPage}</strong>
      </Typography>
      <IconButton
        size="sm"
        variant="outlined"
        color="indigo"
        onClick={next}
        disabled={active === lastPage}
      >
        <ArrowRightIcon strokeWidth={2} className="h-4 w-4" />
      </IconButton>
    </div>
  );
}

Pagination.propTypes = {
    lastPage: PropTypes.number,
    currentPage: PropTypes.number,
}