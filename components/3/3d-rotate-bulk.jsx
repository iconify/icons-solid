import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xme7de77h.css';
import '../../css/d/dv5pw8bok.css';
import '../../css/f/fr7wvgbvb.css';
import '../../css/r/rkavrs1_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="xme7de77h"/><path class="dv5pw8bok"/><path class="fr7wvgbvb"/><path class="rkavrs1_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-rotate-bulk"} {...others} />);
}

export default Component;
