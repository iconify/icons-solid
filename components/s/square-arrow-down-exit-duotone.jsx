import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/q/qrf-xln3k.css';
import '../../css/o/o8uz3xbqw.css';
import '../../css/u/uado-acbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="qrf-xln3k"/><path class="o8uz3xbqw"/><path class="uado-acbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-down-exit-duotone"} {...others} />);
}

export default Component;
