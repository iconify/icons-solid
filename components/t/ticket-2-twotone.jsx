import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/alf66tb6j.css';
import '../../css/u/u2no1jbjc.css';
import '../../css/q/qk660rhic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="alf66tb6j"/><path class="u2no1jbjc"/><path class="qk660rhic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-2-twotone"} {...others} />);
}

export default Component;
