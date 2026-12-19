import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o7j8-pbjx.css';
import '../../css/a/a06pi8bod.css';
import '../../css/n/nrfb0_haf.css';
import '../../css/d/dxi4b4bjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o7j8-pbjx"/><path class="a06pi8bod"/></g><path class="nrfb0_haf"/><path class="dxi4b4bjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:image-duotone"} {...others} />);
}

export default Component;
