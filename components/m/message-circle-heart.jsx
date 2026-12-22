import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/feiqh3squ.css';
import '../../css/r/rkpl_xbqa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="feiqh3squ"/><path class="rkpl_xbqa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-circle-heart"} {...others} />);
}

export default Component;
