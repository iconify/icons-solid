import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e9fi-pnhm.css';
import '../../css/y/ys56-5bhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e9fi-pnhm"/><path class="ys56-5bhn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bookmark-x"} {...others} />);
}

export default Component;
