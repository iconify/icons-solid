import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tze-y1zbo.css';
import '../../css/r/r8gxl2e2z.css';
import '../../css/f/f7srs8bvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tze-y1zbo"/><path class="r8gxl2e2z"/><path class="f7srs8bvs"/><path class="tze-y1zbo"/><path class="r8gxl2e2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sailboat-duotone"} {...others} />);
}

export default Component;
