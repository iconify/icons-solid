import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ohhz_s35v.css';
import '../../css/k/kr9l7gbgs.css';
import '../../css/e/e-sz0-b2b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ohhz_s35v"/><path class="kr9l7gbgs"/><path class="e-sz0-b2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp"} {...others} />);
}

export default Component;
