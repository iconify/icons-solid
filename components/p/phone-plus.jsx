import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/de5w7-mpz.css';
import '../../css/l/l_sndccgx.css';
import '../../css/o/oho3g31vo.css';
import '../../css/j/jpx_l1bvm.css';
import '../../css/d/dw68y1b7l.css';
import '../../css/v/vtwzhsb1j.css';
import '../../css/n/nxjyhl2-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="de5w7-mpz wm-k"/><path class="l_sndccgx wm-k"/><path class="oho3g31vo wm-k"/><path class="jpx_l1bvm wm-shine"/><path class="dw68y1b7l wm-s"/><path class="vtwzhsb1j wm-s"/><path class="nxjyhl2-x wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:phone-plus"} {...others} />);
}

export default Component;
