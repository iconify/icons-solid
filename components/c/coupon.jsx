import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ecwoeoqnq.css';
import '../../css/b/bqx8eybot.css';
import '../../css/t/tk87f_b7p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ecwoeoqnq"/><line x1="14.5" x2="9.5" y1="8" y2="16"/><circle class="bqx8eybot"/><circle class="tk87f_b7p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coupon"} {...others} />);
}

export default Component;
