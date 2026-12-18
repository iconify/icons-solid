import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z3g_lhb8d.css';
import '../../css/a/acgd7tj4s.css';
import '../../css/o/oeweysjkd.css';
import '../../css/x/x96j3_jly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z3g_lhb8d"/><rect class="acgd7tj4s"/><path class="oeweysjkd"/><rect class="x96j3_jly"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:headset-off"} {...others} />);
}

export default Component;
