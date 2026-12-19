import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7qac6bxx.css';
import '../../css/c/c9298xbwj.css';
import '../../css/k/k5hn8hb0v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a7qac6bxx"/><path class="c9298xbwj"/><path class="k5hn8hb0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ghost-outline"} {...others} />);
}

export default Component;
