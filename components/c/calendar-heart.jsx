import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/ww4l8vxzr.css';
import '../../css/u/uwmiyda1w.css';
import '../../css/p/p42bm8b7p.css';
import '../../css/x/x1y23pbib.css';
import '../../css/l/l71d7ob5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ww4l8vxzr"/><path class="uwmiyda1w"/><path class="p42bm8b7p"/><path class="x1y23pbib"/><path class="l71d7ob5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-heart"} {...others} />);
}

export default Component;
