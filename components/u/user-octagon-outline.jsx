import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/ju6nm9bdi.css';
import '../../css/p/p2yl56b4o.css';
import '../../css/q/qp2t27b0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ju6nm9bdi"/><path class="p2yl56b4o"/><path class="qp2t27b0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-octagon-outline"} {...others} />);
}

export default Component;
