import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kx8ix5bhx.css';
import '../../css/s/s5qq-im-w.css';
import '../../css/o/ovklevbyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kx8ix5bhx"/><path class="s5qq-im-w"/><path class="ovklevbyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blocks"} {...others} />);
}

export default Component;
