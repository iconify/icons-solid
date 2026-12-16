import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rfq3arb4v.css';
import '../../css/c/cunhu1ryl.css';
import '../../css/t/tdeyybcem.css';
import '../../css/i/ix3zvobgf.css';
import '../../css/r/rnw023b_o.css';
import '../../css/x/x96y69hqh.css';
import '../../css/o/ol90x_otm.css';
import '../../css/l/l1-1p6d6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rfq3arb4v wm-k"/><path class="cunhu1ryl wm-k"/><path class="tdeyybcem wm-k"/><path class="ix3zvobgf wm-k"/><path class="rnw023b_o wm-shine"/><path class="wm-a x96y69hqh"/><path class="ol90x_otm wm-shine"/><path class="l1-1p6d6n wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:sim-card"} {...others} />);
}

export default Component;
