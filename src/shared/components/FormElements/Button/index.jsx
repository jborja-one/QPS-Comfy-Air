import React from 'react';
import { Link } from 'react-router-dom';

import './Button.css';

const Button = (props) => {
	const classes = [
		'btn',
		props.inverse ? 'btn--inverse' : '',
		`btn-${props.size || 'default'}`,
		props.danger ? 'btn--danger' : '',
		props.className || '',
	]
		.filter(Boolean)
		.join(' ');

	if (props.href) {
		return (
			<a className={classes} href={props.href} onClick={props.onClick}>
				{props.children}
			</a>
		);
	}

	if (props.to) {
		return (
			<Link className={classes} to={props.to} onClick={props.onClick}>
				{props.children}
			</Link>
		);
	}

	return (
		<button
			type={props.type || 'button'}
			className={classes}
			onClick={props.onClick}
			disabled={props.disabled}>
			{props.children}
		</button>
	);
};

export default Button;