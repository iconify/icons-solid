import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dbhn0gb5d.css';
import '../../css/x/x_f-76b_c.css';
import '../../css/v/vregplb1p.css';
import '../../css/z/zwudznxbz.css';
import '../../css/d/d09oy0bgb.css';
import '../../css/l/l67jiab4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dbhn0gb5d"/><path class="x_f-76b_c"/><path class="vregplb1p"/><path class="zwudznxbz"/><path class="d09oy0bgb"/><path class="l67jiab4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:candle-broken"} {...others} />);
}

export default Component;
