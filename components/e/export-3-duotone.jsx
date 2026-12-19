import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/m/mphrb1b5h.css';
import '../../css/a/ajtetcxww.css';
import '../../css/e/e0dpxi4ck.css';
import '../../css/r/r-bm8lb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="mphrb1b5h"/></g><path class="ajtetcxww"/><path class="e0dpxi4ck"/><path class="r-bm8lb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-3-duotone"} {...others} />);
}

export default Component;
