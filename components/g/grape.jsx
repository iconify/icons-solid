import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gq5ezw3gm.css';
import '../../css/x/x5jjr040d.css';
import '../../css/m/mbemrpbzr.css';
import '../../css/n/n8nq8iqcs.css';
import '../../css/q/qfi_mqifv.css';
import '../../css/v/vgv8cqbwe.css';
import '../../css/h/hfop5zb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gq5ezw3gm"/><path class="x5jjr040d"/><path class="mbemrpbzr"/><path class="n8nq8iqcs"/><path class="qfi_mqifv"/><path class="vgv8cqbwe"/><path class="hfop5zb1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:grape"} {...others} />);
}

export default Component;
