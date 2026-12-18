import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/t/ty-s8073h.css';
import '../../css/f/fycaoccom.css';
import '../../css/c/ck5xe4bct.css';
import '../../css/t/tfs8t6bsz.css';
import '../../css/f/fwwte1b3c.css';
import '../../css/d/dpyhh72cd.css';
import '../../css/h/hsu5chldw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="ty-s8073h"/><path class="fycaoccom"/><path class="ck5xe4bct"/><path class="tfs8t6bsz"/><path class="fwwte1b3c"/><path class="dpyhh72cd"/><path class="hsu5chldw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calculator"} {...others} />);
}

export default Component;
