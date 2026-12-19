import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/ozsx5xbni.css';
import '../../css/v/vp0lhobao.css';
import '../../css/q/qi2xq1h8c.css';
import '../../css/d/dnbyelb9j.css';
import '../../css/r/rnpd2kbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ozsx5xbni"/><path class="vp0lhobao"/></g><path class="qi2xq1h8c"/><path class="dnbyelb9j"/><path class="rnpd2kbvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-cross-duotone"} {...others} />);
}

export default Component;
