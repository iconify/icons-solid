import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wbni4d_bb.css';
import '../../css/a/aykwz1buo.css';
import '../../css/f/f6p7rebpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wbni4d_bb"/><path class="aykwz1buo"/><path class="f6p7rebpw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:badge-alert"} {...others} />);
}

export default Component;
