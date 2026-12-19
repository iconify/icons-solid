import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vhwao-7ne.css';
import '../../css/x/xcpbe3b-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="vhwao-7ne"/><path class="xcpbe3b-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:youtube"} {...others} />);
}

export default Component;
