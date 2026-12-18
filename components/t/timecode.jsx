import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lk48-olyu.css';
import '../../css/k/kcp_7yffo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="lk48-olyu"/><path class="kcp_7yffo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:timecode"} {...others} />);
}

export default Component;
