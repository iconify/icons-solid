import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b9xt9nbiz.css';
import '../../css/t/tyzsdbc9q.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/r/rvtuvmt4n.css';
import '../../css/n/nb75_11-h.css';
import '../../css/x/x_u42pbny.css';
import '../../css/v/vssil6quk.css';
import '../../css/r/r21p249hs.css';
import '../../css/p/p3d8qnbry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b9xt9nbiz"/><path class="tyzsdbc9q"/><path class="b9xt9nbiz"/><path class="x9ahn40kq"/><path class="rvtuvmt4n"/><path class="nb75_11-h"/><path class="x_u42pbny"/><path class="vssil6quk"/><path class="r21p249hs"/><path class="p3d8qnbry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cookie-duotone"} {...others} />);
}

export default Component;
