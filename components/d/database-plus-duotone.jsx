import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wex8dxgif.css';
import '../../css/v/viczj_bva.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="wex8dxgif"/><path class="viczj_bva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:database-plus-duotone"} {...others} />);
}

export default Component;
