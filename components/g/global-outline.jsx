import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/c/cgm3u_oxd.css';
import '../../css/u/u-mi8gbgr.css';
import '../../css/n/nmaaubc0l.css';
import '../../css/t/tmoiaaclw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="cgm3u_oxd"/><path class="u-mi8gbgr"/><path class="nmaaubc0l"/><path class="tmoiaaclw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-outline"} {...others} />);
}

export default Component;
