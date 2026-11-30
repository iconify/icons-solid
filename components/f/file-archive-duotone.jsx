import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g4ylxhs_s.css';
import '../../css/w/w47-mzbio.css';
import '../../css/q/qtq3h6bch.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/f/f0lmzehzz.css';
import '../../css/v/vvzek9baq.css';
import '../../css/s/sl466wbwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g4ylxhs_s"/><path class="w47-mzbio"/><path class="qtq3h6bch"/><path class="boz1ay-3b"/><path class="f0lmzehzz"/><path class="vvzek9baq"/><path class="sl466wbwo"/><path class="w47-mzbio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-archive-duotone"} {...others} />);
}

export default Component;
