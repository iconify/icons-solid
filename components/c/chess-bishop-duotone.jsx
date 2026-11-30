import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e6xlibcer.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/l/loqok0bdg.css';
import '../../css/c/c8t8__06d.css';
import '../../css/w/wvg4ydbao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e6xlibcer"/><path class="ax0y5yb0y"/><path class="ax0y5yb0y"/><path class="loqok0bdg"/><path class="c8t8__06d"/><path class="wvg4ydbao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chess-bishop-duotone"} {...others} />);
}

export default Component;
