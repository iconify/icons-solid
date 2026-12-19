import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yuh4s2bik.css';
import '../../css/r/rrdv17b-n.css';
import '../../css/z/zjps7x0vd.css';
import '../../css/f/fwo8ayhzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yuh4s2bik"/><path class="rrdv17b-n"/><path class="zjps7x0vd"/><path class="fwo8ayhzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:colors-square-bulk"} {...others} />);
}

export default Component;
