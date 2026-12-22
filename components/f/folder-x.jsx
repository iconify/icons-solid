import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ooivfpnjw.css';
import '../../css/x/xb0xbac-i.css';
import '../../css/g/g65b0npqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ooivfpnjw"/><path class="xb0xbac-i"/><path class="g65b0npqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-x"} {...others} />);
}

export default Component;
