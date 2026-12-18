import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p2rp2vbyi.css';
import '../../css/p/psub12byn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p2rp2vbyi"/><path class="psub12byn"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fingerprint-off"} {...others} />);
}

export default Component;
