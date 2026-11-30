import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/v/v0s5pqb3x.css';
import '../../css/n/n8-r_ojsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="v0s5pqb3x"/><path class="n8-r_ojsq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:traffic-cone"} {...others} />);
}

export default Component;
