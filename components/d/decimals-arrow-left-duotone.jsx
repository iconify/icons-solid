import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/my4_q3l2t.css';
import '../../css/f/f24knubcv.css';
import '../../css/x/x17ka6xqt.css';
import '../../css/f/f23-nywoq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="my4_q3l2t"/><path class="f24knubcv"/><path class="x17ka6xqt"/><path class="f23-nywoq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:decimals-arrow-left-duotone"} {...others} />);
}

export default Component;
