import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ln2rl4q1h.css';
import '../../css/i/ianaz7b0e.css';
import '../../css/w/wm9kcqk6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ln2rl4q1h"/><path class="ianaz7b0e"/><path class="wm9kcqk6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-upload"} {...others} />);
}

export default Component;
