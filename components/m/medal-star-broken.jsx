import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pg-5slb_b.css';
import '../../css/d/dxgsu15_a.css';
import '../../css/e/exzgzbbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pg-5slb_b"/><path class="dxgsu15_a"/><path class="exzgzbbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:medal-star-broken"} {...others} />);
}

export default Component;
