import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mx9wrzzxx.css';
import '../../css/y/yuf9zwh7j.css';
import '../../css/c/cgb9s1byn.css';
import '../../css/z/z47vugbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mx9wrzzxx"/><path class="yuf9zwh7j"/><path class="cgb9s1byn"/><path class="z47vugbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:milk-duotone"} {...others} />);
}

export default Component;
