import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yx6ni2pxm.css';
import '../../css/x/xxk-m2b_s.css';
import '../../css/p/ph3tth8gx.css';
import '../../css/j/jr421kbnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yx6ni2pxm"/><rect class="xxk-m2b_s"/><rect class="ph3tth8gx"/><path class="jr421kbnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:memory"} {...others} />);
}

export default Component;
