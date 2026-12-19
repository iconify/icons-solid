import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5s5gzzmg.css';
import '../../css/s/sfgq-giep.css';
import '../../css/r/rxtwd8t9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w5s5gzzmg"/><path class="sfgq-giep"/><path class="rxtwd8t9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-15-seconds-bulk"} {...others} />);
}

export default Component;
