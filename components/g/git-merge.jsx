import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_n4-zbul.css';
import '../../css/j/j1qhw3jqq.css';
import '../../css/e/e0l6byw7n.css';
import '../../css/p/p9zo7qrsa.css';
import '../../css/g/gx64qubhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_n4-zbul"/><path class="j1qhw3jqq"/><path class="e0l6byw7n"/><path class="p9zo7qrsa"/><path class="gx64qubhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-merge"} {...others} />);
}

export default Component;
