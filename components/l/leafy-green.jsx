import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/he75cp52d.css';
import '../../css/m/mc8i1r31x.css';
import '../../css/t/tc5d4wb9j.css';
import '../../css/p/pxt71xbzh.css';
import '../../css/m/mr2xth5fx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="he75cp52d wm-shadow"/><path class="mc8i1r31x"/><path class="tc5d4wb9j"/><path class="pxt71xbzh"/><path class="mr2xth5fx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:leafy-green"} {...others} />);
}

export default Component;
