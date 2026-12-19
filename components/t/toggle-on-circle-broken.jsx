import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzvk6ibzx.css';
import '../../css/d/d40-x0b2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzvk6ibzx"/><path class="d40-x0b2p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-on-circle-broken"} {...others} />);
}

export default Component;
