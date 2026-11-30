import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m0dverb2b.css';
import '../../css/t/t43a4ib3i.css';
import '../../css/p/plth1hj0k.css';
import '../../css/z/zybis2bck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m0dverb2b"/><path class="t43a4ib3i"/><path class="plth1hj0k"/><path class="t43a4ib3i"/><path class="zybis2bck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stamp-duotone"} {...others} />);
}

export default Component;
