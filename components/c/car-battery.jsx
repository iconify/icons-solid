import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zbnjy6bui.css';
import '../../css/d/da2p21r4q.css';
import '../../css/i/i3_mgbcia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zbnjy6bui"/><path class="da2p21r4q"/><path class="i3_mgbcia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:car-battery"} {...others} />);
}

export default Component;
