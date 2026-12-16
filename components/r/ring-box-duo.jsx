import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lr2ju7bih.css';
import '../../css/v/vw5egxb6m.css';
import '../../css/u/ubtwd_xbm.css';
import '../../css/x/xvag892ti.css';
import '../../css/w/wfk1dw3gg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lr2ju7bih"/><path class="vw5egxb6m"/><path class="ubtwd_xbm wm-a"/><path class="wm-s xvag892ti"/><path class="wfk1dw3gg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ring-box-duo"} {...others} />);
}

export default Component;
