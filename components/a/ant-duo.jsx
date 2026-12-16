import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-a75qhqs.css';
import '../../css/c/cx82-qtim.css';
import '../../css/m/mte0_nu4w.css';
import '../../css/a/a7zks6fzs.css';
import '../../css/t/tc4o_6buj.css';
import '../../css/p/p2zkcrltv.css';
import '../../css/k/ki3vrac9m.css';
import '../../css/d/dp5nb8byh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k-a75qhqs wm-k"/><path class="cx82-qtim wm-k"/><path class="mte0_nu4w wm-k"/><path class="a7zks6fzs wm-a"/><path class="tc4o_6buj wm-k"/><path class="p2zkcrltv wm-k"/><path class="ki3vrac9m wm-k"/><path class="dp5nb8byh wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ant-duo"} {...others} />);
}

export default Component;
