import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jow3rz6qr.css';
import '../../css/l/l4sx5ebir.css';
import '../../css/z/zx7e-wb5m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jow3rz6qr"/><path class="l4sx5ebir"/><path class="zx7e-wb5m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:store"} {...others} />);
}

export default Component;
