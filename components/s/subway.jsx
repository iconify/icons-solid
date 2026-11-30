import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mp5gldbgj.css';
import '../../css/y/yfkbnyl5m.css';
import '../../css/u/uaehq5dzr.css';
import '../../css/h/h1vp2ob1r.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="mp5gldbgj"/><path class="yfkbnyl5m"/><path class="uaehq5dzr"/><path class="h1vp2ob1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:subway"} {...others} />);
}

export default Component;
