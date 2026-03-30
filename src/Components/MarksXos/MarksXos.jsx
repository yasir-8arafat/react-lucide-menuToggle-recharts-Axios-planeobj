import React, { use } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts';

const MarksXos = ({ marksXosPromise }) => {

    const markXos = use(marksXosPromise).data;
    // console.log(markXos);

    // data processing for the chart cz rechart never work with nested object it only work with plane array of object

    const convertPlaneObject = markXos.map(student => {
        const planeStudent = {
            id: student.id,
            name: student.name,
            majorSubject: student.majorSubject,
            physicsMark: student.subjects.physics,
            mathMark: student.subjects.math,
            chemistryMark: student.subjects.chemistry,
            biologyMark: student.subjects.biology,
            csMark: student.subjects.cs

        }

        const mathPhyAvg = (planeStudent.physicsMark + planeStudent.mathMark) / 2;
        planeStudent.avgMathPhy = mathPhyAvg;

        return planeStudent;
    });

    // console.log(convertPlaneObject);


    return (
        <div className='flex justify-center'>
            <BarChart style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }} data={convertPlaneObject}>
                <CartesianGrid strokeDasharray="3 3"></CartesianGrid>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Tooltip></Tooltip>
                <Legend></Legend>
                <Bar dataKey={'avgMathPhy'} fill="#82ca9d" activeBar={{ fill: 'gold', stroke: 'purple' }} radius={[10, 10, 0, 0]}></Bar>
                <Bar dataKey={'physicsMark'} fill="#8884d8" activeBar={{ fill: 'pink', stroke: 'blue' }} radius={[10, 10, 0, 0]}></Bar>
                <Bar dataKey={'mathMark'} fill="tomato" activeBar={{ fill: 'tomato', stroke: 'green' }} radius={[10, 10, 0, 0]}></Bar>
                <Bar dataKey={'chemistryMark'} fill="orange" activeBar={{ fill: 'orange', stroke: 'yellow' }} radius={[10, 10, 0, 0]}></Bar>
                <Bar dataKey={'biologyMark'} fill="aqua" activeBar={{ fill: 'aqua', stroke: 'aqua' }} radius={[10, 10, 0, 0]}></Bar>
                <Bar dataKey={'csMark'} fill="gray" activeBar={{ fill: 'gray', stroke: 'gray' }} radius={[10, 10, 0, 0]}></Bar>
            </BarChart>
        </div>
    );
};

export default MarksXos;