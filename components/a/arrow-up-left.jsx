import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/psx4j0iry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="18" x2="6" y1="18" y2="6"/><path class="psx4j0iry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-up-left"} {...others} />);
}

export default Component;
