import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/ui8f_vc8r.css';
import '../../css/p/phacpsejs.css';
import '../../css/k/kkyyzccjz.css';
import '../../css/x/xtghtyj2j.css';
import '../../css/x/xymk7h8ly.css';
import '../../css/p/p2oc5kbbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ui8f_vc8r"/><path class="phacpsejs"/><path class="kkyyzccjz"/><path class="xtghtyj2j"/><path class="xymk7h8ly"/><path class="p2oc5kbbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:contact"} {...others} />);
}

export default Component;
