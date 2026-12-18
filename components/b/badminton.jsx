import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ith87b9fg.css';
import '../../css/h/hxkeltz4c.css';
import '../../css/f/fz-ezw1tl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ith87b9fg"/><path class="hxkeltz4c"/><path class="fz-ezw1tl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:badminton"} {...others} />);
}

export default Component;
