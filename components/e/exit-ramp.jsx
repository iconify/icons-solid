import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pv2rp3b3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="4" y1="3.5" y2="20.5"/><path class="pv2rp3b3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:exit-ramp"} {...others} />);
}

export default Component;
