import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2waon-lu.css';
import '../../css/u/ufqamey_u.css';
import '../../css/p/pymq3nb7x.css';
import '../../css/l/lttjh_b1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="d2waon-lu"/><path class="ufqamey_u"/><path class="pymq3nb7x"/><path class="lttjh_b1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hammer-2"} {...others} />);
}

export default Component;
