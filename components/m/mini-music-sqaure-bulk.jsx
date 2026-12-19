import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z1jhew_0y.css';
import '../../css/p/p4jbebs4d.css';
import '../../css/x/xeud8qb7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z1jhew_0y"/><path class="p4jbebs4d"/><path class="xeud8qb7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mini-music-sqaure-bulk"} {...others} />);
}

export default Component;
