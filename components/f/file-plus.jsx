import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kczmq349v.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/d/dygl0op_e.css';
import '../../css/c/c5k0q2skj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kczmq349v"/><path class="vj3k5ibor"/><path class="dygl0op_e"/><path class="c5k0q2skj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-plus"} {...others} />);
}

export default Component;
