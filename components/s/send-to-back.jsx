import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zgj-hobtd.css';
import '../../css/v/vf1svmzac.css';
import '../../css/y/yopvtxeku.css';
import '../../css/p/ppzt3xbmt.css';
import '../../css/w/wpr09fb9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zgj-hobtd"/><path class="vf1svmzac wm-shadow"/><path class="yopvtxeku"/><path class="ppzt3xbmt"/><path class="wpr09fb9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:send-to-back"} {...others} />);
}

export default Component;
