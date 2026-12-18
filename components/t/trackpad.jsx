import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qovq7tbqz.css';
import '../../css/n/n4eh0abzx.css';
import '../../css/g/gepjy2b-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qovq7tbqz"/><path class="n4eh0abzx"/><path class="gepjy2b-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trackpad"} {...others} />);
}

export default Component;
