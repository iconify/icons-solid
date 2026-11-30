import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rrempabjq.css';
import '../../css/q/qewt6i-ty.css';
import '../../css/v/viwg7vona.css';
import '../../css/x/x53hwxb6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rrempabjq"/><path class="qewt6i-ty"/><path class="viwg7vona"/><path class="x53hwxb6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-snow"} {...others} />);
}

export default Component;
