import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v2uqkzbek.css';
import '../../css/x/xgf3cp9_f.css';
import '../../css/d/dh-845bhm.css';
import '../../css/h/hu467ubxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v2uqkzbek"/><path class="xgf3cp9_f"/><path clip-rule="evenodd" class="dh-845bhm"/><path clip-rule="evenodd" class="hu467ubxd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trash-bulk"} {...others} />);
}

export default Component;
