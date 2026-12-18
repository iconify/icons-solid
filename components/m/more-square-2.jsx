import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/pxe4qjbcu.css';
import '../../css/p/px9pbkbkm.css';
import '../../css/o/obrziz0gj.css';
import '../../css/p/p6q_u-fxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="pxe4qjbcu"/><path class="px9pbkbkm"/><path class="obrziz0gj"/><path class="p6q_u-fxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:more-square-2"} {...others} />);
}

export default Component;
