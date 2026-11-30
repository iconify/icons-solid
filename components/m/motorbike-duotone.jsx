import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/ykodqt39m.css';
import '../../css/x/x0fr7mojt.css';
import '../../css/i/ijbqc6bps.css';
import '../../css/r/rz_fjsbrj.css';
import '../../css/a/akpa90bnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ykodqt39m"/><path class="x0fr7mojt"/><path class="ijbqc6bps"/><path class="rz_fjsbrj"/><path class="akpa90bnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:motorbike-duotone"} {...others} />);
}

export default Component;
