import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/l/l__8w_j2y.css';
import '../../css/x/x6uil5b-c.css';
import '../../css/p/ppuc-ijfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="l__8w_j2y"/><path class="x6uil5b-c"/><path class="ppuc-ijfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bar-chart-2"} {...others} />);
}

export default Component;
