import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/khf5lxb-n.css';
import '../../css/i/ioelcnbqe.css';
import '../../css/q/qmauy_88m.css';
import '../../css/n/nymmjxbqe.css';
import '../../css/l/lcw3a7d0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="khf5lxb-n wm-deco"/><path class="ioelcnbqe wm-deco"/><path class="qmauy_88m wm-deco"/><path class="nymmjxbqe wm-k"/><path class="lcw3a7d0y wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:whistle-blueprint"} {...others} />);
}

export default Component;
