import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/d/di_26t1ii.css';
import '../../css/a/acg4b9_6y.css';
import '../../css/u/u1a6urnet.css';
import '../../css/x/xmpk_oqph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="di_26t1ii"/><path class="acg4b9_6y"/><path class="u1a6urnet"/><path class="xmpk_oqph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:status-up-bulk"} {...others} />);
}

export default Component;
