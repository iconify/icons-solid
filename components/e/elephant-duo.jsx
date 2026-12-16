import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n56wtlbrp.css';
import '../../css/n/nh27yvbeu.css';
import '../../css/y/yy6dr2b9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n56wtlbrp"/><path class="nh27yvbeu wm-a"/><path class="yy6dr2b9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:elephant-duo"} {...others} />);
}

export default Component;
