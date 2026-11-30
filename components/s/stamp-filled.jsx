import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x55kwrbuf.css';
import '../../css/k/kxlv84qlw.css';
import '../../css/t/t43a4ib3i.css';
import '../../css/p/plth1hj0k.css';
import '../../css/z/zybis2bck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x55kwrbuf"/><path class="kxlv84qlw"/><path class="t43a4ib3i"/><path class="plth1hj0k"/><path class="zybis2bck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stamp-filled"} {...others} />);
}

export default Component;
