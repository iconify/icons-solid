import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m613xubfz.css';
import '../../css/j/j4mh-hb5p.css';
import '../../css/h/hmb09tknu.css';
import '../../css/o/oyl21voql.css';
import '../../css/l/layjstbkc.css';
import '../../css/m/m488a_bvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="m613xubfz wm-shadow"/><path class="j4mh-hb5p wm-shadow"/><path class="hmb09tknu"/><path class="oyl21voql"/><path class="layjstbkc"/><path class="m488a_bvz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-histogram"} {...others} />);
}

export default Component;
