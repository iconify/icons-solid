import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/f/fy9zgx_1d.css';
import '../../css/l/lebh28dsq.css';
import '../../css/f/f1gyj31uu.css';
import '../../css/j/j745dbb_f.css';
import '../../css/o/oc-x-zfzg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="fy9zgx_1d"/><path class="lebh28dsq"/><circle class="f1gyj31uu"/><circle class="j745dbb_f"/><circle class="oc-x-zfzg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:circuit-board"} {...others} />);
}

export default Component;
