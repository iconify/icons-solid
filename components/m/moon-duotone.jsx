import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hjgg69q2h.css';
import '../../css/n/njpb5ubqi.css';
import '../../css/i/iy4igvm2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hjgg69q2h"/><path class="njpb5ubqi"/></g><path class="iy4igvm2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:moon-duotone"} {...others} />);
}

export default Component;
