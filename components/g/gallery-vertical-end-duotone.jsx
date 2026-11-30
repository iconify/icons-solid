import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lmmfbo2mt.css';
import '../../css/t/t2qnvgbqi.css';
import '../../css/a/axrnp4b4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lmmfbo2mt"/><path class="t2qnvgbqi"/><path class="axrnp4b4f"/><path class="lmmfbo2mt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gallery-vertical-end-duotone"} {...others} />);
}

export default Component;
