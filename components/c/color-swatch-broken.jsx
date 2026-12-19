import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o3-3lh5bw.css';
import '../../css/w/wz0l1_bbs.css';
import '../../css/l/lou8h6wur.css';
import '../../css/o/ogh2ycb6p.css';
import '../../css/r/rp-9x7coi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o3-3lh5bw"/><path class="wz0l1_bbs"/><path class="lou8h6wur"/><path class="ogh2ycb6p"/><path class="rp-9x7coi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:color-swatch-broken"} {...others} />);
}

export default Component;
