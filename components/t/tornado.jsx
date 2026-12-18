import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uj62hqjrt.css';
import '../../css/g/gkdi141ng.css';
import '../../css/t/t5el3qflq.css';
import '../../css/q/qkvcyge6v.css';
import '../../css/u/u1z82abdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uj62hqjrt"/><path class="gkdi141ng"/><path class="t5el3qflq"/><path class="qkvcyge6v"/><path class="u1z82abdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tornado"} {...others} />);
}

export default Component;
