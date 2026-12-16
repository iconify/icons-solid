import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mkxgbvwci.css';
import '../../css/s/sfwk_738m.css';
import '../../css/v/vieg4sb7m.css';
import '../../css/k/kdpij9ifr.css';
import '../../css/l/l481r4bym.css';
import '../../css/x/xgvhk8a-o.css';
import '../../css/e/ejz5ts98u.css';
import '../../css/c/c0qwaevhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="mkxgbvwci wm-shadow"/><path class="sfwk_738m"/><path class="vieg4sb7m wm-deco"/><path class="kdpij9ifr wm-s"/><path class="l481r4bym wm-shine"/><path class="xgvhk8a-o"/><path class="ejz5ts98u wm-deco"/><path class="c0qwaevhn wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:mistletoe"} {...others} />);
}

export default Component;
