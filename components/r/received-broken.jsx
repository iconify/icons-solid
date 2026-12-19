import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p0rryubjb.css';
import '../../css/o/o1hh-eb-k.css';
import '../../css/h/hs-r44b0c.css';
import '../../css/i/imfoshban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="p0rryubjb"/><path class="o1hh-eb-k"/><path class="hs-r44b0c"/><path class="imfoshban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:received-broken"} {...others} />);
}

export default Component;
