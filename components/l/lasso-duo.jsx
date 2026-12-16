import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zdiw1wg8u.css';
import '../../css/j/jbp496b2r.css';
import '../../css/d/dyi7jvbcs.css';
import '../../css/j/jlmk075wa.css';
import '../../css/l/lmlnicbkp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wm-k zdiw1wg8u"/><path class="jbp496b2r wm-k"/><path class="dyi7jvbcs wm-k"/><path class="jlmk075wa wm-a"/><path class="lmlnicbkp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lasso-duo"} {...others} />);
}

export default Component;
