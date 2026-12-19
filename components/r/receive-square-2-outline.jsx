import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/m/mywskmbwh.css';
import '../../css/t/ta5hjn84y.css';
import '../../css/f/fxe_t0j1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="mywskmbwh"/><path class="ta5hjn84y"/><path class="fxe_t0j1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receive-square-2-outline"} {...others} />);
}

export default Component;
