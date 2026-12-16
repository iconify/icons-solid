import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f69fe7bil.css';
import '../../css/w/w5l8f_w9e.css';
import '../../css/s/sour3obdy.css';
import '../../css/v/vsypcbb0e.css';
import '../../css/x/xv2_rfbui.css';
import '../../css/z/z2uuf9rya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="f69fe7bil wm-k"/><path class="w5l8f_w9e wm-k"/><path class="sour3obdy wm-k"/><path class="vsypcbb0e wm-k"/><path class="wm-shine xv2_rfbui"/><path class="wm-a z2uuf9rya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:wallet-minimal"} {...others} />);
}

export default Component;
