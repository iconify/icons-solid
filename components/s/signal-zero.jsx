import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zy--wf9mg.css';
import '../../css/n/n7pougzzo.css';
import '../../css/r/r7qe17-6r.css';
import '../../css/u/uyvfptb2s.css';
import '../../css/f/fzu3pjsiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zy--wf9mg"/><path class="n7pougzzo wm-k"/><path class="r7qe17-6r wm-s"/><path class="uyvfptb2s wm-s"/><path class="fzu3pjsiq wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:signal-zero"} {...others} />);
}

export default Component;
