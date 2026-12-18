import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';
import '../../css/n/naitn_bwp.css';
import '../../css/q/q0mhpacac.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_0eihbwc"/><line x1="7.5" x2="6.5" y1="17.25" y2="20.25"/><circle class="naitn_bwp"/><line x1="15.5" x2="14.5" y1="17.25" y2="20.25"/><circle class="q0mhpacac"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-sleet"} {...others} />);
}

export default Component;
