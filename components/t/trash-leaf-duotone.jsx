import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z017t-b1z.css';
import '../../css/o/od264sftp.css';
import '../../css/h/hrtywvfbs.css';
import '../../css/y/yj7q2l_xi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="z017t-b1z"/><path class="od264sftp"/><path class="hrtywvfbs"/><path class="yj7q2l_xi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:trash-leaf-duotone"} {...others} />);
}

export default Component;
