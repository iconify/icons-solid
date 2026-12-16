import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pj5p6u2le.css';
import '../../css/k/k5ns_-dqz.css';
import '../../css/t/t9uk8ibjz.css';
import '../../css/e/e04d50bnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="pj5p6u2le wm-shadow"/><path class="k5ns_-dqz wm-shadow"/><path class="t9uk8ibjz"/><path class="e04d50bnp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:shopping-basket"} {...others} />);
}

export default Component;
