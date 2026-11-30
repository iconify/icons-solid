import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tfh8xbbbv.css';
import '../../css/k/ko5m8cp9r.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/l/lfbi3hbvk.css';
import '../../css/i/i8h83hbqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tfh8xbbbv"/><path class="ko5m8cp9r"/><path class="boz1ay-3b"/><path class="lfbi3hbvk"/><path class="i8h83hbqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-output-duotone"} {...others} />);
}

export default Component;
