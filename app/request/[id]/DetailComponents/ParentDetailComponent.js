import React from "react";
import DetailMapComponent from "./DetailMapComponent";
import { supabase } from "@/lib/supabase";

async function getSingleRequest(id) {
	try {
		const { data, error } = await supabase.rpc("get_request_by_id", {
			request_id: id,
		});

		if (error) {
			throw new Error(error.message);
		} else {
			return data;
		}
	} catch (error) {
		throw new Error(error.message);
	}
}

async function getDrivers() {
	try {
		const { data, error } = await supabase.rpc("fetch_drivers");

		if (error) {
			throw new Error(error.message);
		} else {
			return data;
		}
	} catch (error) {
		throw new Error(error.message);
	}
}

export default async function ParentDetailComponent(props) {
	const singleRequestData = await getSingleRequest(props.requestId);
	return (
		<DetailMapComponent
			singleRequestData={singleRequestData}
			requestId={props.requestId}
		/>
	);
}
