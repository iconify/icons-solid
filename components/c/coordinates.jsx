import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2053lqba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u2053lqba"/><line x1="6.25" x2="8" y1="10.75" y2="10.75"/><line x1="10.25" x2="12" y1="10.75" y2="10.75"/><line x1="15" x2="15" y1="13.75" y2="15.25"/><line x1="15" x2="15" y1="17.5" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coordinates"} {...others} />);
}

export default Component;
