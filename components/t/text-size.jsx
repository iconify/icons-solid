import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nvv2wtgun.css';
import '../../css/w/w5f90sxup.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nvv2wtgun"/><path class="w5f90sxup"/><path class="j1a2c8bwj"/><path class="dhjxaem7f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-size"} {...others} />);
}

export default Component;
