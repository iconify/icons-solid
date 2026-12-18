import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_n4-zbul.css';
import '../../css/j/j1qhw3jqq.css';
import '../../css/c/cimmn2s7e.css';
import '../../css/p/p9zo7qrsa.css';
import '../../css/g/gi93r_b4g.css';
import '../../css/p/pvv1x3jxh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_n4-zbul"/><path class="j1qhw3jqq"/><path class="cimmn2s7e"/><path class="p9zo7qrsa"/><path class="gi93r_b4g"/><path class="pvv1x3jxh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-pull-request"} {...others} />);
}

export default Component;
