import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n4lx3cc9h.css';
import '../../css/o/o3-4i7b6c.css';
import '../../css/y/ylxodbhng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n4lx3cc9h"/><path class="o3-4i7b6c"/><path class="ylxodbhng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smart-speaker"} {...others} />);
}

export default Component;
