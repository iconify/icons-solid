import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfii-0k4v.css';
import '../../css/f/f82cc2wpb.css';
import '../../css/z/z6odxpbwl.css';
import '../../css/i/ikjm_eb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rfii-0k4v"/><path class="f82cc2wpb"/><circle class="z6odxpbwl"/><line x1="7" x2="20.5" y1="19" y2="19"/><path class="ikjm_eb_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:latency"} {...others} />);
}

export default Component;
