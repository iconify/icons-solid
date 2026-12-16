import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uuuyi9bms.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/l/lchzh2b3u.css';
import '../../css/k/k6u_0bc_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="uuuyi9bms wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="lchzh2b3u"/><path class="k6u_0bc_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:castle-blueprint"} {...others} />);
}

export default Component;
