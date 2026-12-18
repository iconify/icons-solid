import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';
import '../../css/j/jmxpclb3m.css';
import '../../css/h/hj0yuccvk.css';
import '../../css/k/k0smctd-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_0eihbwc"/><circle class="jmxpclb3m"/><circle class="hj0yuccvk"/><circle class="k0smctd-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-snow"} {...others} />);
}

export default Component;
