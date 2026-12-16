import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tluxxvblp.css';
import '../../css/f/f5ww6bc9g.css';
import '../../css/d/dg8dz509e.css';
import '../../css/d/d_a20fmqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tluxxvblp"/><path class="f5ww6bc9g wm-shine"/><path class="dg8dz509e wm-k"/><path class="d_a20fmqn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tennis"} {...others} />);
}

export default Component;
