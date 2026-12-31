import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dg5_obbze.css';
import '../../css/g/g4afxdb8k.css';
import '../../css/l/lzfe2tbtn.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="dg5_obbze"/><path class="g4afxdb8k"/><path class="lzfe2tbtn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:obsstudio"} {...others} />);
}

export default Component;
