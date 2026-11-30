import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/x/x4lmbll8n.css';
import '../../css/r/r-x9gn0zl.css';
import '../../css/x/xe-4fwb6x.css';
import '../../css/t/tfs1v9b-h.css';
import '../../css/v/vum1eeg_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="x4lmbll8n"/><path class="r-x9gn0zl"/><path class="xe-4fwb6x"/><path class="tfs1v9b-h"/><path class="vum1eeg_g"/><path class="irrffbcbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-scissors-duotone"} {...others} />);
}

export default Component;
