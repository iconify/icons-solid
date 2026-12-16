import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tn240bczk.css';
import '../../css/q/q1guv6bud.css';
import '../../css/r/r0sutxx_a.css';
import '../../css/u/uy98x0xts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="tn240bczk wm-shadow"/><path class="q1guv6bud wm-shadow"/><path class="r0sutxx_a"/><path class="uy98x0xts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:switch-camera"} {...others} />);
}

export default Component;
