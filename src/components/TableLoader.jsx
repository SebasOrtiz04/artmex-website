import React from 'react';
import { Spinner, Typography } from '@material-tailwind/react';

import {Card} from "@material-tailwind/react"

const TableLoader = () => {
  return (
    <Card className="bg-gradient-animation w-full flex items-center justify-center h-[100vh] my-2 ">
        <Typography className="text-gray-700/50">
            <Spinner color="indigo"/>
        </Typography>
    </Card>
  );
};

export default TableLoader;