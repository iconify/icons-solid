import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l0sdepzth.css';
import '../../css/e/ezzhmbj5r.css';
import '../../css/k/kr-k332mg.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/j/jzbi-xbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l0sdepzth"/><path class="ezzhmbj5r"/><path class="kr-k332mg"/><path class="x9ahn40kq"/><path class="jzbi-xbqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-ellipsis-filled"} {...others} />);
}

export default Component;
