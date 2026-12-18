import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxt4vubhn.css';
import '../../css/b/bsnm5wbyf.css';
import '../../css/n/nkor2kj_q.css';
import '../../css/n/nqc6jg92e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="dxt4vubhn"/><path class="bsnm5wbyf"/><line x1="5" x2="19" y1="5.25" y2="5.25"/><rect class="nkor2kj_q"/><rect class="nqc6jg92e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:weightlifting"} {...others} />);
}

export default Component;
