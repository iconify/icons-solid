import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/p8s-5obxq.css';
import '../../css/g/g6-dluvua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="p8s-5obxq"/><path class="g6-dluvua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-heart"} {...others} />);
}

export default Component;
