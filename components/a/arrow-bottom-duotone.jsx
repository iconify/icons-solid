import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xm6r3zk5p.css';
import '../../css/o/og3wthb5b.css';
import '../../css/l/ly9vlq55y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xm6r3zk5p"/><path class="og3wthb5b"/></g><path class="ly9vlq55y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-bottom-duotone"} {...others} />);
}

export default Component;
