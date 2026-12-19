import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sonflqngx.css';
import '../../css/o/oy2zm9b1p.css';
import '../../css/r/r6mj2yb9j.css';
import '../../css/x/x63lstr1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sonflqngx"/><path class="oy2zm9b1p"/><path class="r6mj2yb9j"/><path class="x63lstr1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-settings-bold"} {...others} />);
}

export default Component;
