import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/an9ymab-x.css';
import '../../css/s/s7p-e_bxv.css';
import '../../css/j/johjhxbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="an9ymab-x wm-a"/><path class="s7p-e_bxv wm-a"/><path class="johjhxbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:baggage-claim-duo"} {...others} />);
}

export default Component;
