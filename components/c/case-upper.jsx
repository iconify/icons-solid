import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sf4-8pquj.css';
import '../../css/t/thenth0un.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sf4-8pquj"/><path class="thenth0un"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:case-upper"} {...others} />);
}

export default Component;
