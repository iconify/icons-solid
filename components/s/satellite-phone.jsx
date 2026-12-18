import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oxsl6v5ye.css';
import '../../css/q/qzmy8zbfi.css';
import '../../css/j/jhcfzzy8j.css';
import '../../css/j/jmxpclb3m.css';
import '../../css/o/orq2hrxhm.css';
import '../../css/v/vv-ey35hq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="oxsl6v5ye"/><path class="qzmy8zbfi"/><rect class="jhcfzzy8j"/><circle class="jmxpclb3m"/><circle class="orq2hrxhm"/><path class="vv-ey35hq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:satellite-phone"} {...others} />);
}

export default Component;
