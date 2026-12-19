import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j0wxtac9x.css';
import '../../css/c/c4nw-2j4f.css';
import '../../css/m/me3lwxbkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j0wxtac9x"/><path class="c4nw-2j4f"/><path class="me3lwxbkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-outline"} {...others} />);
}

export default Component;
