import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vyx-2ac6d.css';
import '../../css/u/u44yw1beh.css';
import '../../css/v/v9y0l8b3m.css';
import '../../css/o/okrc5xwhe.css';
import '../../css/d/dfoicuuej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vyx-2ac6d"/><path class="u44yw1beh"/><path class="v9y0l8b3m"/><path class="okrc5xwhe"/><path class="dfoicuuej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pet-outline"} {...others} />);
}

export default Component;
