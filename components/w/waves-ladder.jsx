import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/ne6d3sbuz.css';
import '../../css/z/z21b79ahq.css';
import '../../css/e/ex5_2mb8x.css';
import '../../css/k/k1tc2zbco.css';
import '../../css/e/e9nww60js.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ne6d3sbuz"/><path class="z21b79ahq"/><path class="ex5_2mb8x"/><path class="k1tc2zbco"/><path class="e9nww60js"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:waves-ladder"} {...others} />);
}

export default Component;
