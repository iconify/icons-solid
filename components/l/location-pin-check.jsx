import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/fszkmlbah.css';
import '../../css/d/d23lk_dly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="fszkmlbah"/><path class="d23lk_dly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:location-pin-check"} {...others} />);
}

export default Component;
