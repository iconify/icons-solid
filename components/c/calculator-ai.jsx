import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mg2q0zbsy.css';
import '../../css/t/ty-s8073h.css';
import '../../css/f/fycaoccom.css';
import '../../css/c/ck5xe4bct.css';
import '../../css/f/fwwte1b3c.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mg2q0zbsy"/><path class="ty-s8073h"/><path class="fycaoccom"/><path class="ck5xe4bct"/><path class="fwwte1b3c"/><path class="rv8l04xyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calculator-ai"} {...others} />);
}

export default Component;
