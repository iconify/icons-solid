import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/k/k246jgbya.css';
import '../../css/y/yxbslrsoc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="k246jgbya"/><path class="yxbslrsoc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:robot-vacuum"} {...others} />);
}

export default Component;
