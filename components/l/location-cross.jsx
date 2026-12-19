import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/u40er6bba.css';
import '../../css/s/s49vyk64v.css';
import '../../css/w/wx1m8_bcl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="u40er6bba"/><path class="s49vyk64v"/><path class="wx1m8_bcl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-cross"} {...others} />);
}

export default Component;
