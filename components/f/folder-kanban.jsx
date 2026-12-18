import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/d/dehdkzbxg.css';
import '../../css/x/x35vmgmcu.css';
import '../../css/y/yq8mknbbv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="dehdkzbxg"/><path class="x35vmgmcu"/><path class="yq8mknbbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-kanban"} {...others} />);
}

export default Component;
