import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';
import '../../css/k/kjsokvbpl.css';
import '../../css/e/e32n0zb3l.css';
import '../../css/h/hta5h2bdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_0eihbwc"/><circle class="kjsokvbpl"/><circle class="e32n0zb3l"/><circle class="hta5h2bdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-hail"} {...others} />);
}

export default Component;
