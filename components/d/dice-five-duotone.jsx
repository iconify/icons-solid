import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/o/omiuhib9d.css';
import '../../css/l/lr69ohvht.css';
import '../../css/t/to-g7feek.css';
import '../../css/r/rvtuvmt4n.css';
import '../../css/x/x9ahn40kq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="omiuhib9d"/><path class="lr69ohvht"/><path class="to-g7feek"/><path class="rvtuvmt4n"/><path class="x9ahn40kq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dice-five-duotone"} {...others} />);
}

export default Component;
