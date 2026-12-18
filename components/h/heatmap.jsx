import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/u/ujz_t79no.css';
import '../../css/y/yi60hab9e.css';
import '../../css/e/e9crp2bbt.css';
import '../../css/d/d4lvrwbag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="ujz_t79no"/><path class="yi60hab9e"/><path class="e9crp2bbt"/><path class="d4lvrwbag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:heatmap"} {...others} />);
}

export default Component;
