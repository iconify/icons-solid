import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yy4q3-bvs.css';
import '../../css/c/c9wfd5j8z.css';
import '../../css/v/vpale2boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yy4q3-bvs"/><path class="c9wfd5j8z"/><path class="vpale2boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-bulk"} {...others} />);
}

export default Component;
