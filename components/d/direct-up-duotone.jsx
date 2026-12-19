import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g5gjscb9s.css';
import '../../css/s/sptai_g7r.css';
import '../../css/d/dy547ob8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g5gjscb9s"/><path class="sptai_g7r"/></g><path class="dy547ob8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-up-duotone"} {...others} />);
}

export default Component;
