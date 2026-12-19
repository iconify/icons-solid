import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j52nrfsvx.css';
import '../../css/u/u40er6bba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="j52nrfsvx"/><path class="u40er6bba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-minus-twotone"} {...others} />);
}

export default Component;
