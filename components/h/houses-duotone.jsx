import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/shauc7bcc.css';
import '../../css/t/thewtbbsb.css';
import '../../css/w/w6w64fb2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="shauc7bcc"/><path class="thewtbbsb"/><path class="shauc7bcc"/><path class="w6w64fb2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:houses-duotone"} {...others} />);
}

export default Component;
