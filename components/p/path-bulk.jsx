import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bn15e9_9z.css';
import '../../css/t/tznr45bjm.css';
import '../../css/x/x0tz-fz6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bn15e9_9z"/><path class="tznr45bjm"/><path class="x0tz-fz6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-bulk"} {...others} />);
}

export default Component;
