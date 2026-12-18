import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/n/n_gkl3b9p.css';
import '../../css/x/xmklpoezy.css';
import '../../css/x/x5y-ztd0i.css';
import '../../css/y/yj15hcyks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nh234736g"/><path class="n_gkl3b9p"/><line x1="8" x2="10.75" y1="15" y2="15"/><line x1="13.25" x2="16" y1="15" y2="15"/><circle class="xmklpoezy"/><circle class="x5y-ztd0i"/><circle class="yj15hcyks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eye-chart"} {...others} />);
}

export default Component;
