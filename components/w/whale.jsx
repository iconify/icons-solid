import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/njn8t3b8g.css';
import '../../css/w/weuhf5u4i.css';
import '../../css/v/v_9iahb5b.css';
import '../../css/b/b5hrdlrap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="njn8t3b8g wm-k"/><path class="weuhf5u4i"/><path class="v_9iahb5b"/><path class="b5hrdlrap wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:whale"} {...others} />);
}

export default Component;
