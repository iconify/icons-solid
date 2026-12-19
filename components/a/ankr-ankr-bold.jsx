import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vi_ar3boh.css';
import '../../css/w/w32e81ken.css';
import '../../css/k/ktv50kb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vi_ar3boh"/><path class="w32e81ken"/><path class="ktv50kb0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ankr-ankr-bold"} {...others} />);
}

export default Component;
