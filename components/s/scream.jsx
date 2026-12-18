import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fzt2p_b0p.css';
import '../../css/e/eq_kp733z.css';
import '../../css/f/f0ukyib2r.css';
import '../../css/s/s0sbcq8sb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fzt2p_b0p"/><circle class="eq_kp733z"/><circle class="f0ukyib2r"/><path class="s0sbcq8sb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scream"} {...others} />);
}

export default Component;
