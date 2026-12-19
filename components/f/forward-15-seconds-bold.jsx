import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5s5gzzmg.css';
import '../../css/f/f6de6gbsb.css';
import '../../css/e/e37wywbky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w5s5gzzmg"/><path class="f6de6gbsb"/><path class="e37wywbky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-15-seconds-bold"} {...others} />);
}

export default Component;
