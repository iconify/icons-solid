import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z61xopbjh.css';
import '../../css/a/a-5zeacyg.css';
import '../../css/q/q61v61vnc.css';
import '../../css/o/oghd7710c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z61xopbjh"/><path class="a-5zeacyg"/><path class="q61v61vnc"/><path class="oghd7710c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-2user-outline"} {...others} />);
}

export default Component;
