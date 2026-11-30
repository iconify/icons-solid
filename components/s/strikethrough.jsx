import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bd-89hbqo.css';
import '../../css/t/tjutxbbqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bd-89hbqo"/><path class="tjutxbbqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:strikethrough"} {...others} />);
}

export default Component;
