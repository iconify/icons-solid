import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0kwrgn5z.css';
import '../../css/z/zj4zb8bbp.css';
import '../../css/l/lrl998nvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v0kwrgn5z"/><path class="zj4zb8bbp"/><path class="lrl998nvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-check"} {...others} />);
}

export default Component;
