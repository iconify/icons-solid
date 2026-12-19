import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/x/x2c96uznl.css';
import '../../css/a/ax7u60q1e.css';
import '../../css/u/utdb8_bzs.css';
import '../../css/b/bfx8flbhj.css';
import '../../css/i/i9qngr3lx.css';
import '../../css/n/n2fe_2twb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="x2c96uznl"/><path class="ax7u60q1e"/><path class="utdb8_bzs"/><path class="bfx8flbhj"/><path class="i9qngr3lx"/><path class="n2fe_2twb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-success-broken"} {...others} />);
}

export default Component;
