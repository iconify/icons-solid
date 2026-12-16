import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wmaps2b5f.css';
import '../../css/y/yl3luzbjm.css';
import '../../css/q/qhvcb5b4e.css';
import '../../css/k/khwqwhb8n.css';
import '../../css/m/mx8tqrnku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco wmaps2b5f"/><path class="wm-deco yl3luzbjm"/><path class="qhvcb5b4e wm-deco"/><path class="khwqwhb8n wm-k"/><path class="mx8tqrnku wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cursor-blueprint"} {...others} />);
}

export default Component;
