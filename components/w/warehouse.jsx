import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hemlp5bhf.css';
import '../../css/e/ekjmmjbdz.css';
import '../../css/u/u4jazbbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hemlp5bhf"/><path class="ekjmmjbdz"/><path class="u4jazbbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:warehouse"} {...others} />);
}

export default Component;
