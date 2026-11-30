import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p0annkkat.css';
import '../../css/y/yb4zsnzfi.css';
import '../../css/e/enpubjb9p.css';
import '../../css/s/snhds7bha.css';
import '../../css/a/avbqwntxd.css';
import '../../css/c/cq49_nb3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="p0annkkat"/><path class="yb4zsnzfi"/><path class="enpubjb9p"/><path class="snhds7bha"/><path class="avbqwntxd"/><path class="cq49_nb3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-line-dots"} {...others} />);
}

export default Component;
