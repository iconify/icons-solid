import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t4fjf998a.css';
import '../../css/b/ba16uacfu.css';
import '../../css/c/c2pzh0bjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t4fjf998a"/><path class="ba16uacfu"/><path class="c2pzh0bjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tape-measure"} {...others} />);
}

export default Component;
