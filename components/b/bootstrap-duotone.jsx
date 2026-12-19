import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qkvcubbwi.css';
import '../../css/g/go3tt_b7r.css';
import '../../css/a/ac1fz8b5d.css';
import '../../css/p/pr5s85l5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qkvcubbwi"/><path class="go3tt_b7r"/></g><path class="ac1fz8b5d"/><path class="pr5s85l5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bootstrap-duotone"} {...others} />);
}

export default Component;
