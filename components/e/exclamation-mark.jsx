import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/x/xg8__3z6s.css';
import '../../css/l/l5iagcc1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="xg8__3z6s"/><path class="l5iagcc1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:exclamation-mark"} {...others} />);
}

export default Component;
