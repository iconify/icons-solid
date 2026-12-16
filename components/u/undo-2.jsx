import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sqsi_q7jt.css';
import '../../css/i/i4c24rbrv.css';
import '../../css/j/j0ew5yurm.css';
import '../../css/o/oq0l-5-8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="sqsi_q7jt wm-shadow"/><path class="i4c24rbrv wm-shadow"/><path class="j0ew5yurm"/><path class="oq0l-5-8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:undo-2"} {...others} />);
}

export default Component;
