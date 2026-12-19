import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rr3xuwjwo.css';
import '../../css/t/ti0dqbbmo.css';
import '../../css/l/lcqfbjbyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rr3xuwjwo"/><path class="ti0dqbbmo"/><path class="lcqfbjbyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-cross"} {...others} />);
}

export default Component;
