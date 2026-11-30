import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/c4m350m1e.css';
import '../../css/r/ro_6i9bpq.css';
import '../../css/n/nbynehbnw.css';
import '../../css/w/w4wtj70md.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="c4m350m1e"/><path class="ro_6i9bpq"/><path class="nbynehbnw"/><path class="w4wtj70md"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:padding-duotone"} {...others} />);
}

export default Component;
