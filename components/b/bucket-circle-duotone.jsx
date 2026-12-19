import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/f/fw0fwcbtb.css';
import '../../css/q/q8bek7pgr.css';
import '../../css/v/vov6n4sti.css';
import '../../css/e/ewi7m5g6i.css';
import '../../css/u/u2n7ywm_w.css';
import '../../css/t/tdt95cb5d.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="fw0fwcbtb"/><path class="q8bek7pgr"/></g><path class="vov6n4sti"/><path class="ewi7m5g6i"/><path class="u2n7ywm_w"/><path class="tdt95cb5d"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-circle-duotone"} {...others} />);
}

export default Component;
