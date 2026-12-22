import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mgq4vebil.css';
import '../../css/o/owcrvxbsm.css';
import '../../css/w/w14jt1bbi.css';
import '../../css/u/un3d2ob5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mgq4vebil"/><path class="owcrvxbsm"/><path class="w14jt1bbi"/><path class="un3d2ob5e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:message-circle-reply-duotone"} {...others} />);
}

export default Component;
