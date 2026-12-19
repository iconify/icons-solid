import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/h/ht-9hccuq.css';
import '../../css/d/dvrhmii6e.css';
import '../../css/i/i0i0kfb6m.css';
import '../../css/i/idcchbcxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="ht-9hccuq"/><path class="dvrhmii6e"/><path class="i0i0kfb6m"/><path class="idcchbcxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-2-bulk"} {...others} />);
}

export default Component;
