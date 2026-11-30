import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e1jyo75vz.css';
import '../../css/c/cp8u76bgs.css';
import '../../css/t/tsi_0k82k.css';
import '../../css/b/bcn2rpbld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e1jyo75vz"/><path class="cp8u76bgs"/><path class="tsi_0k82k"/><path class="bcn2rpbld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sync"} {...others} />);
}

export default Component;
