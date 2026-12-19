import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/amn-08b3j.css';
import '../../css/o/ojlosccou.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/c4kvhre8u.css';
import '../../css/p/pnfcfrbkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="amn-08b3j"/><path class="ojlosccou"/><g class="n52mgrb1s"><path class="c4kvhre8u"/><path class="pnfcfrbkq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-twotone"} {...others} />);
}

export default Component;
