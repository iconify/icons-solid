import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t9a-y5bqh.css';
import '../../css/j/j6op_tsrr.css';
import '../../css/h/hk7iusfqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t9a-y5bqh"/><path class="j6op_tsrr"/><path class="hk7iusfqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-x"} {...others} />);
}

export default Component;
