import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k60z_0wjf.css';
import '../../css/w/wzq_mkanc.css';
import '../../css/r/rw3zjubru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k60z_0wjf"/><rect class="wzq_mkanc"/><line x1="9" x2="9" y1="6" y2="12"/><path class="rw3zjubru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:send-backward"} {...others} />);
}

export default Component;
