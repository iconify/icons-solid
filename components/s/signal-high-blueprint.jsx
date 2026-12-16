import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/brvjfmb7i.css';
import '../../css/a/a-a65prfw.css';
import '../../css/q/q6tsrdnak.css';
import '../../css/i/i8tdxvysy.css';
import '../../css/y/ygjwpbcfw.css';
import '../../css/u/upb4mybfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="brvjfmb7i wm-deco"/><path class="a-a65prfw wm-deco"/><path class="q6tsrdnak wm-deco"/><path class="i8tdxvysy wm-k"/><path class="wm-a ygjwpbcfw"/><path class="upb4mybfz wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-high-blueprint"} {...others} />);
}

export default Component;
