import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/b/by8dzrbuz.css';
import '../../css/c/cqhz99bld.css';
import '../../css/c/c9vgrnbhn.css';
import '../../css/j/j8yg0wbwf.css';
import '../../css/d/dc1ddwb2z.css';
import '../../css/w/w8yehob1l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="by8dzrbuz"/><path class="cqhz99bld"/><path class="c9vgrnbhn"/><path class="j8yg0wbwf"/><path class="dc1ddwb2z"/><path class="w8yehob1l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:train"} {...others} />);
}

export default Component;
