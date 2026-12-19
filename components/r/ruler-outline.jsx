import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/luytnqqls.css';
import '../../css/e/epae9hztd.css';
import '../../css/x/xo66d5b0r.css';
import '../../css/j/jpu1gjbps.css';
import '../../css/y/yt3jy7g7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="luytnqqls"/><path class="epae9hztd"/><path class="xo66d5b0r"/><path class="jpu1gjbps"/><path class="yt3jy7g7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-outline"} {...others} />);
}

export default Component;
