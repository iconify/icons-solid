import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p1hy5ojnw.css';
import '../../css/w/wpx2c3m-c.css';
import '../../css/j/j6trv5bwz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="p1hy5ojnw"/><path class="wpx2c3m-c"/><path class="j6trv5bwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-left-sketch"} {...others} />);
}

export default Component;
