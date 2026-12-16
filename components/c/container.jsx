import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/nmx9y29wu.css';
import '../../css/y/yorj_9biy.css';
import '../../css/b/bo07ghbca.css';
import '../../css/h/hjs_0dydc.css';
import '../../css/n/na73qvbop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="nmx9y29wu wm-shadow"/><path class="wm-shadow yorj_9biy"/><path class="bo07ghbca"/><path class="hjs_0dydc"/><path class="na73qvbop"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:container"} {...others} />);
}

export default Component;
