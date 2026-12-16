import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/ed_0yskfi.css';
import '../../css/r/r1h73lbik.css';
import '../../css/z/zajwm9bzr.css';
import '../../css/k/kpdbicr3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ed_0yskfi wm-shadow"/><path class="r1h73lbik wm-shadow"/><path class="zajwm9bzr"/><path class="kpdbicr3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:baguette"} {...others} />);
}

export default Component;
