import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/klfbabb-v.css';
import '../../css/t/tsgva-b6o.css';
import '../../css/z/zyk8r3b4r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="klfbabb-v"/><path class="tsgva-b6o"/><path class="zyk8r3b4r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-stack"} {...others} />);
}

export default Component;
