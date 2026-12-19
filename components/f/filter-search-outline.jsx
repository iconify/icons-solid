import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xkem7lb9p.css';
import '../../css/i/ikqlb4qru.css';
import '../../css/b/b2vc_gbuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xkem7lb9p"/><path class="ikqlb4qru"/><path class="b2vc_gbuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-search-outline"} {...others} />);
}

export default Component;
