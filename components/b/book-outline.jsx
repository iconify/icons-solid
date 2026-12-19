import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dkhdm8jua.css';
import '../../css/p/p8_4x5d0c.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/k/k6go79thk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dkhdm8jua"/><path class="p8_4x5d0c"/><path class="xlsmkfbjl"/><path class="k6go79thk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-outline"} {...others} />);
}

export default Component;
