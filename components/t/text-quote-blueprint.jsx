import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xblw1gbzo.css';
import '../../css/d/d2s-_3btm.css';
import '../../css/n/n0obqcbyy.css';
import '../../css/u/uydo03zzs.css';
import '../../css/s/s-wp-xbnb.css';
import '../../css/j/je8utn8_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco xblw1gbzo"/><path class="d2s-_3btm wm-deco"/><path class="n0obqcbyy wm-k"/><path class="uydo03zzs wm-a"/><path class="s-wp-xbnb wm-k"/><path class="je8utn8_z wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:text-quote-blueprint"} {...others} />);
}

export default Component;
