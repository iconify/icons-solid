import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n9oqtlbtu.css';
import '../../css/q/q7ua5h3aj.css';
import '../../css/b/bw7i2cb1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n9oqtlbtu"/><path class="q7ua5h3aj"/><path class="bw7i2cb1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:video-filled"} {...others} />);
}

export default Component;
