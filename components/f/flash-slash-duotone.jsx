import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/x/x5y6yyamt.css';
import '../../css/a/ah935ssfl.css';
import '../../css/g/gnvj6acje.css';
import '../../css/i/iqryijb1w.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e4huvq9ck"/><path class="x5y6yyamt"/><path class="ah935ssfl"/></g><path class="gnvj6acje"/><path class="iqryijb1w"/><path class="nj5_1jday"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-slash-duotone"} {...others} />);
}

export default Component;
