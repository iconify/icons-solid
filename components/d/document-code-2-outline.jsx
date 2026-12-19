import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lqgxpxf7d.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/c/cf61altop.css';
import '../../css/b/bmh9iabzk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lqgxpxf7d"/><path class="wdl-ttwhv"/><path class="cf61altop"/><path class="bmh9iabzk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code-2-outline"} {...others} />);
}

export default Component;
