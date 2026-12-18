import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j3-v-abhy.css';
import '../../css/d/dxz22fbtp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j3-v-abhy"/><line x1="8.5" x2="14.5" y1="11.5" y2="2.75"/><line x1="12.75" x2="18.75" y1="11.5" y2="2.75"/><path class="dxz22fbtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:noodles"} {...others} />);
}

export default Component;
