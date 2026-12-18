import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvez4mbah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yvez4mbah"/><line x1="11.75" x2="4" y1="12.25" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spoon"} {...others} />);
}

export default Component;
