import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bo3pwvbfj.css';
import '../../css/h/hwrjmks1c.css';
import '../../css/f/fkf1q0bae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bo3pwvbfj"/><path class="hwrjmks1c"/><path class="fkf1q0bae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:id-photo"} {...others} />);
}

export default Component;
