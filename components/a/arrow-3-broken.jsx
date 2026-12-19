import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5c-2e9jc.css';
import '../../css/z/z1hbvnb8b.css';
import '../../css/f/fz5fptblv.css';
import '../../css/q/q5zgm5bfv.css';
import '../../css/e/ecd3iybay.css';
import '../../css/g/gdf3xhb4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e5c-2e9jc"/><path class="z1hbvnb8b"/><path class="fz5fptblv"/><path class="q5zgm5bfv"/><path class="ecd3iybay"/><path class="gdf3xhb4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-3-broken"} {...others} />);
}

export default Component;
