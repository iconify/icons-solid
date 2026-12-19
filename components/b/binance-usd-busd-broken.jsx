import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/ns9ck4loj.css';
import '../../css/m/mt6b32bvt.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/u/u84w02k9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ns9ck4loj"/><path class="mt6b32bvt"/><path class="obpwq5b_z"/><path class="u84w02k9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-usd-busd-broken"} {...others} />);
}

export default Component;
