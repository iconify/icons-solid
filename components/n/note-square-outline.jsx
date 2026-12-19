import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r7qwa7byh.css';
import '../../css/i/icnfe0bxr.css';
import '../../css/f/factwua4m.css';
import '../../css/y/y1kk-nb7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r7qwa7byh"/><path class="icnfe0bxr"/><path class="factwua4m"/><path class="y1kk-nb7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-square-outline"} {...others} />);
}

export default Component;
