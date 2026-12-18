import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rgwlzie0l.css';
import '../../css/a/aonx9cckk.css';
import '../../css/n/npb7lyb3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rgwlzie0l"/><path class="aonx9cckk"/><path class="npb7lyb3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:apple"} {...others} />);
}

export default Component;
