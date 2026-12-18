import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddq1uipss.css';
import '../../css/t/th6c18bzv.css';
import '../../css/g/gmadaybic.css';
import '../../css/s/se-281b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ddq1uipss"/><circle class="th6c18bzv"/><rect class="gmadaybic"/><circle class="se-281b6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:body-camera"} {...others} />);
}

export default Component;
