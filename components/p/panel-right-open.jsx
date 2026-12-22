import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rgevs3hxh.css';
import '../../css/b/buvpb7l3t.css';
import '../../css/w/wj9ja5b1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="rgevs3hxh"/><path class="buvpb7l3t"/><path class="wj9ja5b1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:panel-right-open"} {...others} />);
}

export default Component;
