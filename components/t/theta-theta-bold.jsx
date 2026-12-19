import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b1wim7z5c.css';
import '../../css/x/xh8kuob9d.css';
import '../../css/z/z3jm_r_bj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b1wim7z5c"/><path class="xh8kuob9d"/><path class="z3jm_r_bj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:theta-theta-bold"} {...others} />);
}

export default Component;
