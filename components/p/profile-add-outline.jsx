import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/woup172ex.css';
import '../../css/t/t37u2jvrm.css';
import '../../css/g/g7ej9abev.css';
import '../../css/j/jov0hobyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="woup172ex"/><path class="t37u2jvrm"/><path class="g7ej9abev"/><path class="jov0hobyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-add-outline"} {...others} />);
}

export default Component;
