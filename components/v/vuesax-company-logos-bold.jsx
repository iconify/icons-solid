import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w35yin4ty.css';
import '../../css/f/fgphr8bgz.css';
import '../../css/j/j_eemacjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w35yin4ty"/><path class="fgphr8bgz"/><path class="j_eemacjm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-company-logos-bold"} {...others} />);
}

export default Component;
