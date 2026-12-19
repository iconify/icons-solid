import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ludrjnkig.css';
import '../../css/n/n4cr08byd.css';
import '../../css/j/j9ycnz_5z.css';
import '../../css/h/hesrgibuq.css';
import '../../css/e/e6sbi_bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ludrjnkig"/><path class="n4cr08byd"/><path class="j9ycnz_5z"/><path class="hesrgibuq"/><path class="e6sbi_bxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:keyboard-outline"} {...others} />);
}

export default Component;
