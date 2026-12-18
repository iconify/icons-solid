import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c0nndg1vt.css';
import '../../css/z/zj4zb8bbp.css';
import '../../css/w/w6fz3ibyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c0nndg1vt"/><path class="zj4zb8bbp"/><path class="w6fz3ibyl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-minus"} {...others} />);
}

export default Component;
