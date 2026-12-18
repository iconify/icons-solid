import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4prwacrf.css';
import '../../css/a/amymanb9z.css';
import '../../css/g/gjyxzhlxy.css';
import '../../css/l/lwwm1qnck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s4prwacrf"/><path class="amymanb9z"/><path class="gjyxzhlxy"/><path class="lwwm1qnck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:minimize"} {...others} />);
}

export default Component;
