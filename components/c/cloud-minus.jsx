import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/s4iy8wb9p.css';
import '../../css/i/iqhbohbfd.css';
import '../../css/h/haezs7p7l.css';
import '../../css/r/re7oe9bft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="s4iy8wb9p"/><path class="iqhbohbfd"/><path class="haezs7p7l"/><path class="re7oe9bft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-minus"} {...others} />);
}

export default Component;
