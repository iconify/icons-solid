import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aycivy1ne.css';
import '../../css/x/x2zg4xbfp.css';
import '../../css/f/fab7i96in.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aycivy1ne"/><path class="x2zg4xbfp"/><path class="fab7i96in"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:award-outline"} {...others} />);
}

export default Component;
