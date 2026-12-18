import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cyjucacoy.css';
import '../../css/t/tzfaat-vk.css';
import '../../css/o/o8eradb2k.css';
import '../../css/l/l31l2fbyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cyjucacoy"/><path class="tzfaat-vk"/><path class="o8eradb2k"/><path class="l31l2fbyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:move"} {...others} />);
}

export default Component;
