import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/p/pk_defboq.css';
import '../../css/d/dx_0_5bgb.css';
import '../../css/d/d7bbvqj3f.css';
import '../../css/x/xfr42pfda.css';
import '../../css/q/qg2mbsk3f.css';
import '../../css/w/wrdwhbk_e.css';
import '../../css/h/hiqvvfbef.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="pk_defboq"/><path class="dx_0_5bgb"/><path class="d7bbvqj3f"/><path class="xfr42pfda"/><path class="qg2mbsk3f"/><path class="wrdwhbk_e"/><path class="hiqvvfbef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:usb-duotone"} {...others} />);
}

export default Component;
