import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tye0eobsx.css';
import '../../css/l/lm73byj8a.css';
import '../../css/t/t_-hrvm1n.css';
import '../../css/o/o2oun66qg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tye0eobsx"/><path class="lm73byj8a"/><path class="t_-hrvm1n"/><path class="o2oun66qg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-remove-bold"} {...others} />);
}

export default Component;
