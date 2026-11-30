import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i4jakw2uu.css';
import '../../css/t/t-h7q1a6t.css';
import '../../css/l/lefkcbb2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i4jakw2uu"/><path class="t-h7q1a6t"/><path class="lefkcbb2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lock-open-filled"} {...others} />);
}

export default Component;
