import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a83bgf6bb.css';
import '../../css/o/oz0915ifu.css';
import '../../css/c/c8346u61p.css';
import '../../css/r/r48g30b8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a83bgf6bb"/><path class="oz0915ifu"/><path class="c8346u61p"/><path class="r48g30b8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-programming-outline"} {...others} />);
}

export default Component;
