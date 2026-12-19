import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehko6zlkw.css';
import '../../css/y/yv2hw1b-i.css';
import '../../css/s/syvq9ibwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ehko6zlkw"/><path class="yv2hw1b-i"/><path class="syvq9ibwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-slash-bold"} {...others} />);
}

export default Component;
