import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qy4lucbeq.css';
import '../../css/l/lbhn075ou.css';
import '../../css/c/cnv39kwqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qy4lucbeq"/><path class="lbhn075ou"/><path class="cnv39kwqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-bulk"} {...others} />);
}

export default Component;
