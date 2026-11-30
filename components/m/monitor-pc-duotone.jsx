import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kz9wz8e3s.css';
import '../../css/k/ko4u_hbud.css';
import '../../css/o/oh5kudbin.css';
import '../../css/k/ktib43via.css';
import '../../css/o/onkj6v7in.css';
import '../../css/w/wji8sd8mc.css';
import '../../css/c/cxn_csbtl.css';
import '../../css/m/mkm_atb3y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kz9wz8e3s"/><path class="ko4u_hbud"/><path class="oh5kudbin"/><path class="ktib43via"/><path class="onkj6v7in"/><path class="wji8sd8mc"/><path class="cxn_csbtl"/><path class="mkm_atb3y"/><path class="ko4u_hbud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:monitor-pc-duotone"} {...others} />);
}

export default Component;
