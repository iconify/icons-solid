import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mcbtv5bil.css';
import '../../css/e/elckfjbzg.css';
import '../../css/o/ofsuro8ju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mcbtv5bil"/><path class="elckfjbzg"/><path class="ofsuro8ju"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:octagon-alert"} {...others} />);
}

export default Component;
