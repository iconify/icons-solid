import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/trmq65bbv.css';
import '../../css/r/ru4gl_q7x.css';
import '../../css/o/o2hgwkblz.css';
import '../../css/m/mv1sa3b-l.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="trmq65bbv"/><path class="ru4gl_q7x"/><path class="o2hgwkblz"/><path class="mv1sa3b-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:battery-full"} {...others} />);
}

export default Component;
