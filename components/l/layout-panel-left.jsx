import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dzd9gdb5u.css';
import '../../css/i/i5e-2-bds.css';
import '../../css/q/qc32k5_1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dzd9gdb5u"/><path class="i5e-2-bds"/><path class="qc32k5_1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-panel-left"} {...others} />);
}

export default Component;
