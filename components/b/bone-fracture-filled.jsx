import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tr54yxbhn.css';
import '../../css/l/lpp7r-fqi.css';
import '../../css/u/up3us_bxo.css';
import '../../css/h/hu_nst-ga.css';
import '../../css/d/dq9z3sbtp.css';
import '../../css/y/y9rv5wb1u.css';
import '../../css/w/wl2csfkfw.css';
import '../../css/q/qtf_x_bmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tr54yxbhn"/><path class="lpp7r-fqi"/><path class="up3us_bxo"/><path class="hu_nst-ga"/><path class="dq9z3sbtp"/><path class="y9rv5wb1u"/><path class="wl2csfkfw"/><path class="qtf_x_bmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bone-fracture-filled"} {...others} />);
}

export default Component;
