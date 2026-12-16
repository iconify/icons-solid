import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/gs3pyp3wh.css';
import '../../css/q/q_fbdbbvh.css';
import '../../css/u/um-kzv30g.css';
import '../../css/o/o1h4qkbvw.css';
import '../../css/p/pv95-zgev.css';
import '../../css/i/iydenxm-p.css';
import '../../css/e/ewgudtb9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="gs3pyp3wh"/><path class="q_fbdbbvh"/><path class="um-kzv30g wm-shine"/><path class="o1h4qkbvw wm-k"/><path class="pv95-zgev wm-a"/><path class="iydenxm-p"/><path class="ewgudtb9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:carrot"} {...others} />);
}

export default Component;
