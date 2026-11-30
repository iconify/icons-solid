import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ammae8b9m.css';
import '../../css/m/mvn96nb-r.css';
import '../../css/l/lgk2jsbps.css';
import '../../css/d/duyzl7a3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ammae8b9m"/><path class="mvn96nb-r"/><path class="lgk2jsbps"/><path class="duyzl7a3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-scorpio"} {...others} />);
}

export default Component;
