import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/a/ae4bzbbqx.css';
import '../../css/c/csu25ibol.css';
import '../../css/t/ti-aatbnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dfdznmv6n"/><path class="ae4bzbbqx"/></g><path class="csu25ibol"/><path class="ti-aatbnp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:kanban-duotone"} {...others} />);
}

export default Component;
