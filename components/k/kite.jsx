import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jvm9utb-o.css';
import '../../css/e/esokio8gw.css';
import '../../css/m/mfa-ycbjn.css';
import '../../css/h/h3dd5sjdg.css';
import '../../css/x/xazy2iriw.css';
import '../../css/k/kbmp4ybcx.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jvm9utb-o"/><path class="esokio8gw wm-s"/><path class="mfa-ycbjn wm-shine"/><path class="h3dd5sjdg wm-k"/><path class="wm-a xazy2iriw"/><path class="kbmp4ybcx wm-s"/><path class="wm-deco wo89xnbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:kite"} {...others} />);
}

export default Component;
