import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mbwvahgqv.css';
import '../../css/o/o1jbssbjx.css';
import '../../css/e/e-snfmbth.css';
import '../../css/p/pmnhtsb2p.css';
import '../../css/h/h3_4oabhl.css';
import '../../css/w/wdwre1jyi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mbwvahgqv"/><path class="o1jbssbjx"/><path class="e-snfmbth"/><path class="pmnhtsb2p"/><path class="h3_4oabhl"/><path class="wdwre1jyi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:truck-time-bulk"} {...others} />);
}

export default Component;
