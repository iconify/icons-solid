import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a2we3ztkf.css';
import '../../css/c/c82pkg_8m.css';
import '../../css/g/gtwy6ybqf.css';
import '../../css/q/qep2kg7fp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a2we3ztkf"/><path class="c82pkg_8m"/></g><path class="gtwy6ybqf"/><path class="qep2kg7fp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mountain-duotone"} {...others} />);
}

export default Component;
