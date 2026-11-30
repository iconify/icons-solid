import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lpac9tnja.css';
import '../../css/w/wc9g6-byd.css';
import '../../css/z/zjj8obbxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lpac9tnja"/><path class="wc9g6-byd"/><path class="zjj8obbxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pen"} {...others} />);
}

export default Component;
