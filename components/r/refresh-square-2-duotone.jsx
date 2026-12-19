import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/j/jcfhrfb8b.css';
import '../../css/a/alt11jb-q.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/t/taw73jbto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="jcfhrfb8b"/><path class="alt11jb-q"/></g><path class="g7faa2bnd"/><path class="taw73jbto"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-square-2-duotone"} {...others} />);
}

export default Component;
