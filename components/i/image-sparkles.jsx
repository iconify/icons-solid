import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bkcwrz6lb.css';
import '../../css/j/jvutln98e.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/w/wbg8dy6lk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bkcwrz6lb"/><path class="jvutln98e"/><path class="tgic7sbbo"/><path class="wbg8dy6lk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-sparkles"} {...others} />);
}

export default Component;
