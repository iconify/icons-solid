import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rkt8hub8g.css';
import '../../css/b/be0d853hq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rkt8hub8g"/><path class="be0d853hq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:fire"} {...others} />);
}

export default Component;
