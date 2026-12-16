import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vv4ztnbxt.css';
import '../../css/g/glf_o-1uh.css';
import '../../css/x/x-_0a7yfg.css';
import '../../css/m/mqkdpt3im.css';
import '../../css/b/b0zwttk7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vv4ztnbxt"/><path class="glf_o-1uh wm-a"/><path class="wm-a x-_0a7yfg"/><path class="mqkdpt3im"/><path class="b0zwttk7i wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:peach-duo"} {...others} />);
}

export default Component;
