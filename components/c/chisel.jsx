import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxd3vdb1b.css';
import '../../css/k/klrxg98xv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxd3vdb1b"/><path class="klrxg98xv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chisel"} {...others} />);
}

export default Component;
