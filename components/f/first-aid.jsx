import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hpu9ibbjf.css';
import '../../css/s/s36ocdbwf.css';
import '../../css/w/wy3gwccvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hpu9ibbjf"/><path class="s36ocdbwf"/><path class="wy3gwccvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:first-aid"} {...others} />);
}

export default Component;
