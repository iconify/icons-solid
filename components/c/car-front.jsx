import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lmyzw5wvc.css';
import '../../css/q/qsvthsbqf.css';
import '../../css/k/knfgqwk-t.css';
import '../../css/t/t23vlcl0v.css';
import '../../css/b/b2nufm5_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="lmyzw5wvc wm-shadow"/><path class="qsvthsbqf wm-shadow"/><path class="knfgqwk-t"/><path class="t23vlcl0v"/><path class="b2nufm5_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:car-front"} {...others} />);
}

export default Component;
