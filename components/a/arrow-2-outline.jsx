import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e0q04sbib.css';
import '../../css/v/v5zicvdvb.css';
import '../../css/x/xutk-utpu.css';
import '../../css/l/lymce1sds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e0q04sbib"/><path class="v5zicvdvb"/><path class="xutk-utpu"/><path class="lymce1sds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-2-outline"} {...others} />);
}

export default Component;
