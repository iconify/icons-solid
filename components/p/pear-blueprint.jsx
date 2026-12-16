import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/jhzeqz-kk.css';
import '../../css/k/krnf_lb1i.css';
import '../../css/s/sdaucgb_l.css';
import '../../css/p/p6mlesgjp.css';
import '../../css/z/zqam9-b2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="jhzeqz-kk wm-deco"/><path class="krnf_lb1i wm-deco"/><path class="sdaucgb_l wm-deco"/><path class="p6mlesgjp wm-k"/><path class="wm-a zqam9-b2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pear-blueprint"} {...others} />);
}

export default Component;
