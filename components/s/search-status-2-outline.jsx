import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fid5xwjrj.css';
import '../../css/b/b1p2-5z1c.css';
import '../../css/k/k3nid3p5x.css';
import '../../css/p/pu_mqvbnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fid5xwjrj"/><path class="b1p2-5z1c"/><path class="k3nid3p5x"/><path class="pu_mqvbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-2-outline"} {...others} />);
}

export default Component;
