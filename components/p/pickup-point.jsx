import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ddu-1ck.css';
import '../../css/l/l0-vcccpp.css';
import '../../css/v/vdt1k6cfc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v-ddu-1ck"/><rect class="l0-vcccpp"/><path class="vdt1k6cfc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:pickup-point"} {...others} />);
}

export default Component;
