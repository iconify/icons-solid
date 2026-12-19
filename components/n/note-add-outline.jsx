import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w_w7ctb7a.css';
import '../../css/b/bvdvtvwkq.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/h/h9tbi_b_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w_w7ctb7a"/><path class="bvdvtvwkq"/><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="h9tbi_b_u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-add-outline"} {...others} />);
}

export default Component;
