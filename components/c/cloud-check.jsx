import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/ktwy8yb3j.css';
import '../../css/i/iqhbohbfd.css';
import '../../css/h/haezs7p7l.css';
import '../../css/d/d2pxw1d9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="ktwy8yb3j"/><path class="iqhbohbfd"/><path class="haezs7p7l"/><path class="d2pxw1d9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-check"} {...others} />);
}

export default Component;
