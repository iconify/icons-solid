import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/m2on8brku.css';
import '../../css/l/l9rwmk6ir.css';
import '../../css/a/aiqvwgw3d.css';
import '../../css/w/wx9goibwm.css';
import '../../css/o/o0k1bhb-h.css';
import '../../css/e/ekpf0zfob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="m2on8brku"/><path class="l9rwmk6ir"/><path class="aiqvwgw3d"/><path class="wx9goibwm"/><path class="o0k1bhb-h"/><path class="ekpf0zfob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:landmark"} {...others} />);
}

export default Component;
