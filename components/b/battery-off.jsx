import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/jv6462b2v.css';
import '../../css/y/yt6ozshjs.css';
import '../../css/x/xj9rr9lvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="jv6462b2v"/><path class="yt6ozshjs"/><path class="xj9rr9lvk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:battery-off"} {...others} />);
}

export default Component;
