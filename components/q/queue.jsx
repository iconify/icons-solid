import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z20rmvbfv.css';
import '../../css/l/lh_d7eb-v.css';
import '../../css/t/tili_qbfc.css';
import '../../css/l/l19oqabzb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="z20rmvbfv"/><circle class="lh_d7eb-v"/><circle class="tili_qbfc"/><path class="l19oqabzb"/><line x1="3" x2="21" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:queue"} {...others} />);
}

export default Component;
