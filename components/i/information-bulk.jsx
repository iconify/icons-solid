import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jpzr0ob4k.css';
import '../../css/s/s6w4_tq6v.css';
import '../../css/y/y796nvbap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jpzr0ob4k"/><path class="s6w4_tq6v"/><path class="y796nvbap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:information-bulk"} {...others} />);
}

export default Component;
