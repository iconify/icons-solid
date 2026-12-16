import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pgv5of25n.css';
import '../../css/h/h68ikib2q.css';
import '../../css/a/afii9acul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="pgv5of25n wm-shadow"/><path class="h68ikib2q wm-shadow"/><path class="afii9acul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:signal-zero"} {...others} />);
}

export default Component;
