import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b5k49ex5i.css';
import '../../css/e/ec9atxbpe.css';
import '../../css/k/k24ofpbcr.css';
import '../../css/h/h_izbqb6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b5k49ex5i"/><path class="ec9atxbpe"/></g><path class="k24ofpbcr"/><path class="h_izbqb6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-minus-duotone"} {...others} />);
}

export default Component;
