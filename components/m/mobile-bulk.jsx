import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xdv-cgbmi.css';
import '../../css/d/dgm4d22-d.css';
import '../../css/f/f2j0e0b6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xdv-cgbmi"/><path class="dgm4d22-d"/><path class="f2j0e0b6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-bulk"} {...others} />);
}

export default Component;
