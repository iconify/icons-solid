import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/erldqe4zb.css';
import '../../css/m/m61addc0t.css';
import '../../css/y/y_8ladbdn.css';
import '../../css/r/r9escw61m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="erldqe4zb"/><path class="m61addc0t"/><path class="y_8ladbdn"/><path class="r9escw61m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clover"} {...others} />);
}

export default Component;
