import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t0q-8i23w.css';
import '../../css/z/zj4zb8bbp.css';
import '../../css/m/mtde41gld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t0q-8i23w"/><path class="zj4zb8bbp"/><path class="mtde41gld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-copy"} {...others} />);
}

export default Component;
