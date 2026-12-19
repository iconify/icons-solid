import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bi02zsbbm.css';
import '../../css/q/qn1w2fbmx.css';
import '../../css/q/q7eb8xe5q.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bi02zsbbm"/><path class="qn1w2fbmx"/><path class="q7eb8xe5q"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nebulas-nas-outline"} {...others} />);
}

export default Component;
