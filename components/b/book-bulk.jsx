import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/ff5abdc8k.css';
import '../../css/r/rijjzbcry.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/k/k6go79thk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ff5abdc8k"/><path class="rijjzbcry"/><path class="xlsmkfbjl"/><path class="k6go79thk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-bulk"} {...others} />);
}

export default Component;
