import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/l/ld-oracet.css';
import '../../css/y/yvro64bwf.css';
import '../../css/d/drvsk_b-l.css';
import '../../css/o/oinep1bvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="ld-oracet"/><path class="yvro64bwf"/><path class="drvsk_b-l"/><path class="oinep1bvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-circle-outline"} {...others} />);
}

export default Component;
