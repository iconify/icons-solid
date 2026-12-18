import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h5tnbm_al.css';
import '../../css/o/on1pn37pe.css';
import '../../css/r/r75jtrg_j.css';
import '../../css/a/abxd61bkm.css';
import '../../css/r/ruyx55bvn.css';
import '../../css/p/p4_elprac.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h5tnbm_al"/><path class="on1pn37pe"/><path class="r75jtrg_j"/><path class="abxd61bkm"/><path class="ruyx55bvn"/><path class="p4_elprac"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:chair"} {...others} />);
}

export default Component;
