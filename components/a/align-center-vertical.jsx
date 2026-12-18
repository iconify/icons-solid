import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x1f4lc3zb.css';
import '../../css/y/y9v_cgb1f.css';
import '../../css/c/cv2b3sbzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x1f4lc3zb"/><path class="y9v_cgb1f"/><path class="cv2b3sbzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-center-vertical"} {...others} />);
}

export default Component;
