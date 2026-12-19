import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/ciyv5-mdf.css';
import '../../css/d/dg20agbgg.css';
import '../../css/y/y9ho3797w.css';
import '../../css/w/wkguxlbwn.css';
import '../../css/h/hwdao7bmd.css';
import '../../css/c/c043djbkb.css';
import '../../css/t/tgvfgwbfq.css';
import '../../css/m/m05xsf7id.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ciyv5-mdf"/><path class="dg20agbgg"/><path class="y9ho3797w"/></g><path class="wkguxlbwn"/><path class="hwdao7bmd"/><path class="c043djbkb"/><path class="tgvfgwbfq"/><path class="m05xsf7id"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-add-duotone"} {...others} />);
}

export default Component;
