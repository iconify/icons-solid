import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/d57hhac2s.css';
import '../../css/x/xxa711rok.css';
import '../../css/l/lnoluhb3x.css';
import '../../css/o/o0oqh_n7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="d57hhac2s wm-shadow"/><path class="wm-shadow xxa711rok"/><path class="lnoluhb3x"/><path class="o0oqh_n7q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:text-quote"} {...others} />);
}

export default Component;
