import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aitm6ybsj.css';
import '../../css/f/f0bgmww7u.css';
import '../../css/x/xrjqkkijb.css';
import '../../css/l/l_5aqvbvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aitm6ybsj"/><path class="f0bgmww7u"/><path class="xrjqkkijb"/><path class="l_5aqvbvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-outline"} {...others} />);
}

export default Component;
