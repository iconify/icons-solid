import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qh2b_gb2t.css';
import '../../css/o/oqt1sfkbl.css';
import '../../css/i/i8c5o93fr.css';
import '../../css/y/yx-18nbop.css';
import '../../css/u/ugb1lbc9x.css';
import '../../css/k/koadc7bie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qh2b_gb2t"/><path class="oqt1sfkbl"/><path class="i8c5o93fr"/></g><path class="yx-18nbop"/><path class="ugb1lbc9x"/><path class="koadc7bie"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2-duotone"} {...others} />);
}

export default Component;
