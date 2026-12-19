import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yi6yip8-m.css';
import '../../css/y/yt70zc7ng.css';
import '../../css/f/fzuq9rbnr.css';
import '../../css/h/hspdd90sk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yi6yip8-m"/><path class="yt70zc7ng"/><path class="fzuq9rbnr"/><path class="hspdd90sk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-2-outline"} {...others} />);
}

export default Component;
