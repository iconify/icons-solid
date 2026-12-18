import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wftw7f3jo.css';
import '../../css/d/dg_cm1bdh.css';
import '../../css/z/zctupnr8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wftw7f3jo"/><line x1="10.5" x2="13.5" y1="5.5" y2="5.5"/><path class="dg_cm1bdh"/><rect class="zctupnr8w"/><line x1="12" x2="12" y1="18.25" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:iv-bag"} {...others} />);
}

export default Component;
