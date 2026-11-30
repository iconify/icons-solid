import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmxzxmb5e.css';
import '../../css/h/h0rbfxbti.css';
import '../../css/b/blb04z4oc.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/d/dm9erwber.css';
import '../../css/f/f1gkwmk7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qmxzxmb5e"/><path class="h0rbfxbti"/><path class="blb04z4oc"/><path class="l1f8f8wpk"/><path class="dm9erwber"/><path class="f1gkwmk7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-2x2-x-duotone"} {...others} />);
}

export default Component;
