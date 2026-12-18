import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/doq60eb7x.css';
import '../../css/e/eciuaibln.css';
import '../../css/e/eqe5qcb3p.css';
import '../../css/h/hut1axbsl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="doq60eb7x"/><path class="eciuaibln"/><path class="eqe5qcb3p"/><path class="hut1axbsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:minimize-2"} {...others} />);
}

export default Component;
