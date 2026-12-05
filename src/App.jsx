import {Route,Routes,Link} from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout';

import Overview from './pages/Overview';
import Projects from './pages/Projects';
import Analytics from './pages/Analytics';
import Activity from './pages/Activity';

import './App.css';

//WebScoket realted imports
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProjectStatus } from "./redux/projectSlice.js";



export default function App(){

  const dispatch = useDispatch();

const projects = useSelector(
    state => state.projects.items
);

const socketRef = useRef(null);

useEffect(() => {

    const socket = new WebSocket(
    import.meta.env.VITE_WS_URL || "ws://localhost:8080"
);

    socketRef.current = socket;

    socket.onopen = () => {
        console.log("WebSocket connected");
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        dispatch(updateProjectStatus(data));
    };

    return () => socket.close();

}, [dispatch]);

useEffect(() => {

    const socket = socketRef.current;

    function sendIds() {
        const ids = projects.map(project => project.id);

        socket.send(JSON.stringify(ids));
    }

    if (socket.readyState === WebSocket.OPEN) {
        sendIds();
    }

    socket.addEventListener("open", sendIds);

    return () => {
        socket.removeEventListener("open", sendIds);
    };

}, [projects]);

  return(
    <Routes>

      <Route path="/" element={<DashboardLayout/>}>

        <Route index element={<Overview/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/analytics" element={<Analytics/>}/>
        <Route path="/activity" element={<Activity/>}/>

      </Route>
      
    </Routes>
  );

}