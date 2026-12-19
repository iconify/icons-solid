import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kbdyo5bei.css';
import '../../css/a/a2zhasbpw.css';
import '../../css/u/u83gdkbuw.css';
import '../../css/z/zj3a4pw1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kbdyo5bei"/><path class="a2zhasbpw"/><path class="u83gdkbuw"/><path class="zj3a4pw1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:story-outline"} {...others} />);
}

export default Component;
