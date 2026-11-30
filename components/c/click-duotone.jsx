import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xonyxbh8a.css';
import '../../css/p/pz7674esk.css';
import '../../css/l/lc5x2ibfk.css';
import '../../css/o/ohoen2bpb.css';
import '../../css/a/acdzs7-0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xonyxbh8a"/><path class="pz7674esk"/><path class="lc5x2ibfk"/><path class="ohoen2bpb"/><path class="acdzs7-0b"/><path class="xonyxbh8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:click-duotone"} {...others} />);
}

export default Component;
