import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b940cqq3r.css';
import '../../css/a/a5lltibeq.css';
import '../../css/z/zyo8bcb0f.css';
import '../../css/u/uhxxesbfq.css';
import '../../css/c/cg-_wgbsk.css';
import '../../css/n/nz1os9goo.css';
import '../../css/m/mihjk4f2x.css';
import '../../css/k/kdipc9bpu.css';
import '../../css/h/huolonbbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b940cqq3r wm-k"/><path class="a5lltibeq wm-k"/><path class="wm-k zyo8bcb0f"/><path class="uhxxesbfq wm-k"/><path class="cg-_wgbsk wm-shine"/><path class="nz1os9goo wm-a"/><path class="mihjk4f2x wm-s"/><path class="kdipc9bpu wm-s"/><path class="huolonbbl wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:watermelon"} {...others} />);
}

export default Component;
