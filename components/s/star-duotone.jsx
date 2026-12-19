import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/euqfsv5qn.css';
import '../../css/s/s92eo4bhy.css';
import '../../css/n/nl9szp3-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="euqfsv5qn"/><path class="s92eo4bhy"/></g><path class="nl9szp3-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-duotone"} {...others} />);
}

export default Component;
