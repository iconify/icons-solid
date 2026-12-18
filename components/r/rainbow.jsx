import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z8pngebsc.css';
import '../../css/u/uk3fpwj9j.css';
import '../../css/f/fy-vvxk-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z8pngebsc"/><path class="uk3fpwj9j"/><path class="fy-vvxk-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rainbow"} {...others} />);
}

export default Component;
