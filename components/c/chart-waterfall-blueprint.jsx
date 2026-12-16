import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/slrjeub7o.css';
import '../../css/i/iv5499baw.css';
import '../../css/v/v5jdyxbhx.css';
import '../../css/d/d9068bb3u.css';
import '../../css/x/xhl_hbctp.css';
import '../../css/q/q7owavo8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="slrjeub7o wm-deco"/><path class="iv5499baw wm-deco"/><path class="v5jdyxbhx wm-deco"/><path class="d9068bb3u wm-k"/><path class="wm-a xhl_hbctp"/><path class="q7owavo8u wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-waterfall-blueprint"} {...others} />);
}

export default Component;
