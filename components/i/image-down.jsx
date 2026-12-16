import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/or36fcbpi.css';
import '../../css/p/py06_1oqb.css';
import '../../css/e/e3uyedbmg.css';
import '../../css/o/o9exewbqw.css';
import '../../css/t/tsyyc5sre.css';
import '../../css/x/xon4sg1gw.css';
import '../../css/c/cnd_wbb9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="or36fcbpi wm-shadow"/><path class="py06_1oqb"/><path class="e3uyedbmg"/><path class="o9exewbqw"/><path class="tsyyc5sre"/><path class="xon4sg1gw"/><path class="cnd_wbb9j wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:image-down"} {...others} />);
}

export default Component;
