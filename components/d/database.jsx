import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wf3ob64_z.css';
import '../../css/w/wwgkfojga.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wf3ob64_z"/><path class="wwgkfojga"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:database"} {...others} />);
}

export default Component;
