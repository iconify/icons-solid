import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gdfsr665v.css';
import '../../css/j/jn-vywj6r.css';
import '../../css/s/scrp1qbno.css';
import '../../css/o/o536-zbqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="gdfsr665v"/><path class="jn-vywj6r"/><path class="scrp1qbno"/><path class="o536-zbqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:plus-minus"} {...others} />);
}

export default Component;
