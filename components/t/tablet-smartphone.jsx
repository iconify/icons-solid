import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jowp4jbkt.css';
import '../../css/r/rcbxfvb_o.css';
import '../../css/y/y2dqo_ium.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jowp4jbkt"/><path class="rcbxfvb_o"/><path class="y2dqo_ium"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:tablet-smartphone"} {...others} />);
}

export default Component;
