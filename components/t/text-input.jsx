import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r73pyyblg.css';
import '../../css/j/jb4ve5bfx.css';
import '../../css/z/z6ovbcf7s.css';
import '../../css/o/ophx7tuyi.css';
import '../../css/d/d2gpzsh-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r73pyyblg"/><path class="jb4ve5bfx"/><path class="z6ovbcf7s"/><path class="ophx7tuyi"/><path class="d2gpzsh-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-input"} {...others} />);
}

export default Component;
