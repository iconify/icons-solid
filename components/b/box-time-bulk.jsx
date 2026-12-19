import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r8vf-tajr.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/p/pp1biabsj.css';
import '../../css/g/gfn6nnmqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r8vf-tajr"/><path class="g9tl8abyn"/><path class="pp1biabsj"/><path class="gfn6nnmqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-time-bulk"} {...others} />);
}

export default Component;
