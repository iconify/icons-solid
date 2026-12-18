import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hquwynbbz.css';
import '../../css/w/w1fmrkb0u.css';
import '../../css/b/b-n8jybyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hquwynbbz"/><path class="w1fmrkb0u"/><path class="b-n8jybyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-hexagon"} {...others} />);
}

export default Component;
