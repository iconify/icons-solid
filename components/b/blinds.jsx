import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/i/il6q0ccne.css';
import '../../css/b/b672p2x4o.css';
import '../../css/e/eqoc9oblq.css';
import '../../css/m/ma68fpb1v.css';
import '../../css/s/sjgd64bae.css';
import '../../css/q/qdp8a_byw.css';
import '../../css/x/xaoponbzy.css';
import '../../css/k/k8q2bob0v.css';
import '../../css/a/aj03vgb1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGTraYzejk" x1="8" x2="13" y1="6" y2="19" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="il6q0ccne wm-k"/><path class="b672p2x4o wm-k"/><path class="eqoc9oblq wm-k"/><path class="ma68fpb1v wm-k"/><path class="sjgd64bae wm-k"/><path fill="url(#SVGTraYzejk)" class="qdp8a_byw wm-a"/><path class="wm-a xaoponbzy"/><path class="k8q2bob0v wm-k"/><path class="aj03vgb1g wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:blinds"} {...others} />);
}

export default Component;
