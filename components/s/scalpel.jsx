import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d1j2v_2su.css';
import '../../css/l/lnvtuxbtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d1j2v_2su"/><path class="lnvtuxbtw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scalpel"} {...others} />);
}

export default Component;
