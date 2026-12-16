import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/ja19qbcmd.css';
import '../../css/x/xj3r-zjge.css';
import '../../css/k/koi57xvbf.css';
import '../../css/t/tlo-jjbpp.css';
import '../../css/r/rcaxmbcrr.css';
import '../../css/e/ef-pnouxu.css';
import '../../css/x/x0yiij_cm.css';
import '../../css/k/k6ssntx0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ja19qbcmd wm-k"/><path class="wm-k xj3r-zjge"/><path class="koi57xvbf wm-k"/><path class="tlo-jjbpp wm-k"/><path class="rcaxmbcrr wm-shine"/><path class="ef-pnouxu wm-a"/><path class="wm-a x0yiij_cm"/><path class="k6ssntx0p wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:folder-heart"} {...others} />);
}

export default Component;
