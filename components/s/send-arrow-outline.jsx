import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ghinm_brn.css';
import '../../css/s/s5yplwl1r.css';
import '../../css/o/o9qjlxrbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ghinm_brn"/><path class="s5yplwl1r"/><path class="o9qjlxrbk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-arrow-outline"} {...others} />);
}

export default Component;
