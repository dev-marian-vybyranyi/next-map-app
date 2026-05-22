"use client";
import usePlacesAutocomplete, {
	getGeocode,
	getLatLng,
} from "use-places-autocomplete";
import useOnclickOutside from "react-cool-onclickoutside";
import { useState, useEffect } from "react";

export default function PlaceSearchOrigin(props) {
	const {
		ready,
		value,
		suggestions: { status, data },
		setValue,
		clearSuggestions,
	} = usePlacesAutocomplete({
		requestOptions: {
			locationRestriction: {
				east: 0.2326563647742727,
				north: 51.71776022186027,
				south: 51.261869493743234,
				west: -0.6296478824980343,
			},
		},
		debounce: 300,
	});
	const ref = useOnclickOutside(() => {
		clearSuggestions();
	});

	const handleInput = (e) => {
		setValue(e.target.value);
	};

	const handleSelect =
		({ description }) =>
		() => {
			setValue(description, false);
			clearSuggestions();

			getGeocode({ address: description }).then((results) => {
				const { lat, lng } = getLatLng(results[0]);
				props.setSearchOriginLatitude(lat);
				props.setSearchOriginLongitude(lng);
			});
		};

	useEffect(() => {
		if (props.searchOriginLatitude && props.searchOriginLongitude) {
			console.log(
				`Retrieved ${props.searchOriginLatitude} and ${props.searchOriginLongitude}`
			);
		}
	}, [props.searchOriginLatitude, props.searchOriginLongitude]);

	const renderSuggestions = () =>
		data.map((suggestion) => {
			const {
				place_id,
				structured_formatting: { main_text, secondary_text },
			} = suggestion;

			return (
				<li
					className="bg-blue-100 my-2 cursor-pointer"
					key={place_id}
					onClick={handleSelect(suggestion)}
				>
					<strong>{main_text}</strong> <small>{secondary_text}</small>
				</li>
			);
		});

	return (
		<div ref={ref}>
			<input
				value={value}
				onChange={handleInput}
				disabled={!ready}
				className="w-full bg-black my-2 h-10 rounded-xl text-white font-bold p-2"
				placeholder="Your origin?"
			/>
			{status === "OK" && <ul>{renderSuggestions()}</ul>}
		</div>
	);
}
