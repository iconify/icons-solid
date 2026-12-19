import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/azrtne15y.css';
import '../../css/n/n2nvx1nva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="azrtne15y"/><path class="n2nvx1nva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-in-2-bold"} {...others} />);
}

export default Component;
