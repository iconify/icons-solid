import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/x/x4lmbll8n.css';
import '../../css/a/atb1wccrl.css';
import '../../css/p/pa_4e3bgz.css';
import '../../css/r/r-x9gn0zl.css';
import '../../css/x/xe-4fwb6x.css';
import '../../css/t/tfs1v9b-h.css';
import '../../css/v/vum1eeg_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="mcy1d9ynx"/><path class="x4lmbll8n"/><path class="atb1wccrl"/><path class="pa_4e3bgz"/><path class="r-x9gn0zl"/><path class="xe-4fwb6x"/><path class="tfs1v9b-h"/><path class="vum1eeg_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-bottom-dashed-scissors-duotone"} {...others} />);
}

export default Component;
