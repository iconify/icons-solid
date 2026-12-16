import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b_w-okbdz.css';
import '../../css/y/yjp621tnw.css';
import '../../css/a/ap6xy6bdo.css';
import '../../css/t/trsn-_baw.css';
import '../../css/n/n8h525bxb.css';
import '../../css/l/lmi068b2x.css';
import '../../css/a/aed_vqqcr.css';
import '../../css/r/rpq1tqbjn.css';
import '../../css/w/wn0nukbsk.css';
import '../../css/v/vyb51qbwe.css';
import '../../css/i/i3nxkcc4u.css';
import '../../css/u/u5gkdibir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b_w-okbdz wm-shadow"/><path class="wm-shadow yjp621tnw"/><path class="ap6xy6bdo"/><path class="trsn-_baw"/><path class="n8h525bxb"/><path class="lmi068b2x"/><path class="aed_vqqcr wm-shine"/><path class="rpq1tqbjn wm-shine"/><path class="wn0nukbsk"/><path class="vyb51qbwe"/><path class="i3nxkcc4u"/><path class="u5gkdibir"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:message-circle-warning"} {...others} />);
}

export default Component;
