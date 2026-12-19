import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ioz7bxb5f.css';
import '../../css/d/dgm4d22-d.css';
import '../../css/u/ut35r_b-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ioz7bxb5f"/><path class="dgm4d22-d"/><path class="ut35r_b-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-outline"} {...others} />);
}

export default Component;
