import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4lcodbav.css';
import '../../css/y/ydts8eb_t.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/a/aixssybsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r4lcodbav"/><path class="ydts8eb_t"/><path class="lzwnn5fmy"/><path class="aixssybsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-3-bulk"} {...others} />);
}

export default Component;
