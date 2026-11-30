import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/a/ae-e09b3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="h2-2dgnfu"/><path class="ae-e09b3w"/><path class="irrffbcbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-2x2-duotone"} {...others} />);
}

export default Component;
