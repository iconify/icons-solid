import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yy3j72bho.css';
import '../../css/g/gx5pz6bfj.css';
import '../../css/h/hqhdfgbqi.css';
import '../../css/m/mh5xt0b8h.css';
import '../../css/t/t0b9s8l2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yy3j72bho"/><path class="gx5pz6bfj"/><path class="hqhdfgbqi"/><path class="mh5xt0b8h"/><path class="t0b9s8l2p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask-bold"} {...others} />);
}

export default Component;
