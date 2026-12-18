import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pjn9m8byz.css';
import '../../css/p/p_ueak1ny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pjn9m8byz"/><path class="p_ueak1ny"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-backup"} {...others} />);
}

export default Component;
