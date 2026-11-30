import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t026_dbgm.css';
import '../../css/h/h9zp6cbji.css';
import '../../css/w/wtks0dbcg.css';
import '../../css/g/g68c50ydg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t026_dbgm"/><path class="h9zp6cbji"/><path class="wtks0dbcg"/><path class="g68c50ydg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:volume"} {...others} />);
}

export default Component;
