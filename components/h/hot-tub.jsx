import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qsaxmuvqb.css';
import '../../css/b/bo1z52b_e.css';
import '../../css/n/nmdbwgbnz.css';
import '../../css/t/tr01oyj2u.css';
import '../../css/y/ymd_5iu5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qsaxmuvqb"/><circle class="bo1z52b_e"/><circle class="nmdbwgbnz"/><circle class="tr01oyj2u"/><path class="ymd_5iu5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hot-tub"} {...others} />);
}

export default Component;
