import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rcq7f007x.css';
import '../../css/u/u_5twvb6i.css';
import '../../css/e/ezrd7o_rv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rcq7f007x"/><path class="u_5twvb6i"/><path class="ezrd7o_rv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cctv"} {...others} />);
}

export default Component;
