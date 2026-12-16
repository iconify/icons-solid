import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/o/oe-ucmltw.css';
import '../../css/n/n6uxh0ogw.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/p/pnbczn4-o.css';
import '../../css/p/pogswgb_q.css';
import '../../css/d/d-r-ufb-w.css';
import '../../css/p/pex09lbmy.css';
import '../../css/i/iw35cmbyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="oe-ucmltw wm-deco"/><path class="n6uxh0ogw wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="pnbczn4-o wm-k"/><path class="pogswgb_q wm-a"/><path class="d-r-ufb-w wm-s"/><path class="pex09lbmy wm-k"/><path class="iw35cmbyp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hospital-bed-blueprint"} {...others} />);
}

export default Component;
