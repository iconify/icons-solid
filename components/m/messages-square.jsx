import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y_gt156iq.css';
import '../../css/d/dv7gp4bpr.css';
import '../../css/l/liwk1kbim.css';
import '../../css/k/kv7z9qbtb.css';
import '../../css/i/iznqi3bao.css';
import '../../css/x/xbcyhz0oz.css';
import '../../css/l/lv11hiudf.css';
import '../../css/d/divmmopgx.css';
import '../../css/w/wnvz5xbza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k y_gt156iq"/><path class="dv7gp4bpr wm-a"/><path class="liwk1kbim wm-deco"/><path class="kv7z9qbtb wm-k"/><path class="iznqi3bao wm-a"/><path class="wm-shadow xbcyhz0oz"/><path class="lv11hiudf wm-shine"/><path class="divmmopgx wm-shine"/><path class="wm-shine wnvz5xbza"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:messages-square"} {...others} />);
}

export default Component;
