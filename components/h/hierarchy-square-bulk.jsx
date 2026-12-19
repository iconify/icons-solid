import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/n/n72wedcjt.css';
import '../../css/a/a1p3qrb1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="n72wedcjt"/><path class="a1p3qrb1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-square-bulk"} {...others} />);
}

export default Component;
