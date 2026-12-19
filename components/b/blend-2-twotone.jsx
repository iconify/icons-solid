import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i974pqvur.css';
import '../../css/l/l-edipy7g.css';
import '../../css/f/f0hq2h06x.css';
import '../../css/w/wcmx8mbuc.css';
import '../../css/b/br0wr3q4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i974pqvur"/><path class="l-edipy7g"/><path class="f0hq2h06x"/><path class="wcmx8mbuc"/><path class="br0wr3q4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blend-2-twotone"} {...others} />);
}

export default Component;
