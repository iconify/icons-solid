import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/u/uu_t2tbpt.css';
import '../../css/n/nexhjzbrn.css';
import '../../css/s/sqyuicbar.css';
import '../../css/u/uvnn6cb7s.css';
import '../../css/r/r67bnxbko.css';
import '../../css/c/cdlustb4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><path class="uu_t2tbpt"/><path class="nexhjzbrn"/><path class="sqyuicbar"/><path class="uvnn6cb7s"/><path class="r67bnxbko"/><path class="cdlustb4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:donut"} {...others} />);
}

export default Component;
