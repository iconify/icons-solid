import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqp-epbrd.css';
import '../../css/q/qlcitpbgb.css';
import '../../css/m/mq2pcp1by.css';
import '../../css/r/rml7o1adf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="gqp-epbrd"/><circle class="qlcitpbgb"/><circle class="mq2pcp1by"/><circle class="rml7o1adf"/><line x1="12.23" x2="14.7" y1="7.55" y2="6.59"/><line x1="11.33" x2="14.03" y1="11.83" y2="14.53"/><line x1="6.92" x2="5.83" y1="12.68" y2="15.22"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:molecule"} {...others} />);
}

export default Component;
