import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i4jec-bzk.css';
import '../../css/e/egf5fbbpy.css';
import '../../css/w/w3u4y1x7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i4jec-bzk"/><path class="egf5fbbpy"/><path class="w3u4y1x7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-4-outline"} {...others} />);
}

export default Component;
