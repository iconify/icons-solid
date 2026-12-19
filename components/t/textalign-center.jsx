import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/k/kd6fwzeep.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/z/z5r515bkv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f9j156bja"/><path class="kd6fwzeep"/><path class="fedpg_vtg"/><path class="z5r515bkv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-center"} {...others} />);
}

export default Component;
