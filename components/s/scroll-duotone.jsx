import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qx9zzjs7g.css';
import '../../css/s/s4xm6yutu.css';
import '../../css/g/gwkumbjwh.css';
import '../../css/v/v7cxl3zwh.css';
import '../../css/e/ehw9fwbut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qx9zzjs7g"/><path class="s4xm6yutu"/><path class="gwkumbjwh"/><path class="v7cxl3zwh"/><path class="ehw9fwbut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scroll-duotone"} {...others} />);
}

export default Component;
