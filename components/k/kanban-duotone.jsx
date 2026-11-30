import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pt72d5bhm.css';
import '../../css/t/tt9f763no.css';
import '../../css/m/mqjl2cofm.css';
import '../../css/s/s_qnepbtm.css';
import '../../css/j/j3ato-bxi.css';
import '../../css/d/ds_qvubnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pt72d5bhm"/><path class="tt9f763no"/><path class="mqjl2cofm"/><path class="s_qnepbtm"/><path class="j3ato-bxi"/><path class="ds_qvubnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:kanban-duotone"} {...others} />);
}

export default Component;
