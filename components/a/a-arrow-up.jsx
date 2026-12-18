import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ugf51g_eh.css';
import '../../css/l/lf_j9_occ.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ugf51g_eh"/><path class="lf_j9_occ"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:a-arrow-up"} {...others} />);
}

export default Component;
