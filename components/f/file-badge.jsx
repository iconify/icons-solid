import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y52hdjbih.css';
import '../../css/g/gy5q6rbmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y52hdjbih"/><path class="gy5q6rbmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:file-badge"} {...others} />);
}

export default Component;
