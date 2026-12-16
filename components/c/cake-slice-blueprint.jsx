import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/o/oj9xb2nje.css';
import '../../css/z/z16_4ph8g.css';
import '../../css/w/wr92o1bsm.css';
import '../../css/g/g1uc8bc7e.css';
import '../../css/w/w85riewhk.css';
import '../../css/s/s5i1kub1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="oj9xb2nje wm-deco"/><path class="wm-deco z16_4ph8g"/><path class="wm-deco wr92o1bsm"/><path class="g1uc8bc7e wm-k"/><path class="w85riewhk wm-a"/><path class="s5i1kub1m wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cake-slice-blueprint"} {...others} />);
}

export default Component;
