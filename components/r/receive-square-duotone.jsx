import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/e/e9v5zbcdq.css';
import '../../css/h/hd625ebyz.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/h/h5t59pb1g.css';
import '../../css/a/a7ngh6y7q.css';
import '../../css/k/kzuaz1x-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="e9v5zbcdq"/><path class="hd625ebyz"/></g><path class="g7faa2bnd"/><path class="h5t59pb1g"/><path class="a7ngh6y7q"/><path class="kzuaz1x-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receive-square-duotone"} {...others} />);
}

export default Component;
