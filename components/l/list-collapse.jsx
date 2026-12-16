import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p_zhnmbtw.css';
import '../../css/l/lepej5b6x.css';
import '../../css/o/ojh2hyp8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="p_zhnmbtw wm-shadow"/><path class="lepej5b6x wm-shadow"/><path class="ojh2hyp8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:list-collapse"} {...others} />);
}

export default Component;
