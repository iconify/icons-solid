import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u-38uzbxs.css';
import '../../css/y/y6vbedchh.css';
import '../../css/v/v3lv7we5q.css';
import '../../css/x/xmkykqb7l.css';
import '../../css/y/yn65uwbmt.css';
import '../../css/q/q5cgpmb4r.css';
import '../../css/d/djanaiu4g.css';
import '../../css/u/u3xrh8jvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u-38uzbxs"/><path class="y6vbedchh"/><path class="v3lv7we5q"/><path class="xmkykqb7l"/><path class="yn65uwbmt"/><path class="q5cgpmb4r"/><path class="djanaiu4g"/><path class="u3xrh8jvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wind-arrow-up-duotone"} {...others} />);
}

export default Component;
