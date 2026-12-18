import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhzu72ogj.css';
import '../../css/w/w5id_b8qp.css';
import '../../css/o/oxmzhrf0p.css';
import '../../css/o/o_bh6_bkp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lhzu72ogj"/><path class="w5id_b8qp"/><circle class="oxmzhrf0p"/><circle class="o_bh6_bkp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:galaxy"} {...others} />);
}

export default Component;
