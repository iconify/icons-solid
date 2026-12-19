import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/frwgd9b2v.css';
import '../../css/f/f1f7lgnvv.css';
import '../../css/r/r8t6z5l3n.css';
import '../../css/n/nqgmdgbpd.css';
import '../../css/n/nvqk1qbvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="frwgd9b2v"/><path class="f1f7lgnvv"/><path class="r8t6z5l3n"/><path class="nqgmdgbpd"/><path class="nvqk1qbvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sound-bulk"} {...others} />);
}

export default Component;
