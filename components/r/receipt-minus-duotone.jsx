import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u1j1robpz.css';
import '../../css/i/in95sowug.css';
import '../../css/z/zjc1hef7l.css';
import '../../css/t/tkosc909l.css';
import '../../css/g/g18d6eb-b.css';
import '../../css/t/t3whl5b4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u1j1robpz"/><path class="in95sowug"/><path class="zjc1hef7l"/></g><path class="tkosc909l"/><path class="g18d6eb-b"/><path class="t3whl5b4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-minus-duotone"} {...others} />);
}

export default Component;
