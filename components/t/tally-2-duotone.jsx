import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1tvwejhn.css';
import '../../css/e/egxngrbff.css';
import '../../css/r/r3faxubne.css';
import '../../css/t/t87ohzbeq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j1tvwejhn"/><path class="egxngrbff"/><path class="r3faxubne"/><path class="t87ohzbeq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tally-2-duotone"} {...others} />);
}

export default Component;
