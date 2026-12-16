import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/ym7rtdb2q.css';
import '../../css/m/m68ec4e5d.css';
import '../../css/o/o8ynyrbgy.css';
import '../../css/t/thrji8faj.css';
import '../../css/v/vyd605b5u.css';
import '../../css/s/sek-s_1in.css';
import '../../css/y/ykgh2lxng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco ym7rtdb2q"/><path class="m68ec4e5d wm-deco"/><path class="o8ynyrbgy wm-k"/><path class="thrji8faj wm-k"/><path class="vyd605b5u wm-k"/><circle class="sek-s_1in wm-k"/><circle class="wm-k ykgh2lxng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:squirrel-blueprint"} {...others} />);
}

export default Component;
