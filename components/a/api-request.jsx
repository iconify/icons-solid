import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sh259bcze.css';
import '../../css/o/oq071lbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sh259bcze"/><line x1="15.5" x2="21" y1="12" y2="12"/><path class="oq071lbya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:api-request"} {...others} />);
}

export default Component;
