import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ck-8ftflh.css';
import '../../css/w/wa_nm66sb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ck-8ftflh"/><path class="wa_nm66sb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:elderly"} {...others} />);
}

export default Component;
