import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ry8j2ubni.css';
import '../../css/w/w5vt7qbhh.css';
import '../../css/h/hc8o4cbgb.css';
import '../../css/x/x5mvg8b9t.css';
import '../../css/a/akkxipbzw.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ry8j2ubni"/><path class="w5vt7qbhh"/><path class="hc8o4cbgb"/><path class="x5mvg8b9t"/><path class="akkxipbzw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kn-1x1"} {...others} />);
}

export default Component;
