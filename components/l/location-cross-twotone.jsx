import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/u40er6bba.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/p/pc6dnuxqq.css';
import '../../css/j/jzgwjxbrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="u40er6bba"/><g class="gklhx3bqs"><path class="pc6dnuxqq"/><path class="jzgwjxbrg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-cross-twotone"} {...others} />);
}

export default Component;
