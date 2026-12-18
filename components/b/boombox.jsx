import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml0u4gb2q.css';
import '../../css/m/mv8hm1bsq.css';
import '../../css/o/ojt_tlbyh.css';
import '../../css/k/kolcptjxe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ml0u4gb2q"/><path class="mv8hm1bsq"/><circle class="ojt_tlbyh"/><circle class="kolcptjxe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boombox"} {...others} />);
}

export default Component;
