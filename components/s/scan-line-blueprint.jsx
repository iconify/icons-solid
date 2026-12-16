import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/w0getdboi.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/v/vkn5_ac_i.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/l/lvenwvbyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="w0getdboi wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="vkn5_ac_i wm-k"/><path class="wm-a x26a8iq1c"/><path class="lvenwvbyo wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:scan-line-blueprint"} {...others} />);
}

export default Component;
