import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hsa5mvjcq.css';
import '../../css/l/li4h2ebqt.css';
import '../../css/s/scrjrq4pb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hsa5mvjcq"/><path class="li4h2ebqt"/><path class="scrjrq4pb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-duotone"} {...others} />);
}

export default Component;
