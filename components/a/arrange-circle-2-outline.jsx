import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/ddh2tylrh.css';
import '../../css/o/obfuwabzo.css';
import '../../css/t/tglrr-72j.css';
import '../../css/m/mw1al0b_p.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ddh2tylrh"/><path class="obfuwabzo"/><path class="tglrr-72j"/><path class="mw1al0b_p"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-circle-2-outline"} {...others} />);
}

export default Component;
