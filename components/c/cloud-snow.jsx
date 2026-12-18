import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dza1onb6k.css';
import '../../css/f/fbzbx5b5u.css';
import '../../css/p/p02u2yb7l.css';
import '../../css/t/ta51-lbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dza1onb6k"/><path class="fbzbx5b5u"/><path class="p02u2yb7l"/><path class="ta51-lbrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-snow"} {...others} />);
}

export default Component;
