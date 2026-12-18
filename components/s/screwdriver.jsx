import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ap2i5ccbr.css';
import '../../css/b/b1kxq6y2s.css';
import '../../css/w/washhhbtm.css';
import '../../css/x/xffo-f8fb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ap2i5ccbr"/><path class="b1kxq6y2s"/><path class="washhhbtm"/><path class="xffo-f8fb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:screwdriver"} {...others} />);
}

export default Component;
