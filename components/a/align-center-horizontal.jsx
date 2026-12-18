import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdk9_oksp.css';
import '../../css/p/p27wa9w-q.css';
import '../../css/p/pyt847bfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xdk9_oksp"/><path class="p27wa9w-q"/><path class="pyt847bfx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-center-horizontal"} {...others} />);
}

export default Component;
