import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oq5zb4b0v.css';
import '../../css/t/tdkluy51h.css';
import '../../css/e/egbb448cf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oq5zb4b0v"/><path class="tdkluy51h"/><path class="egbb448cf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:test-tube"} {...others} />);
}

export default Component;
