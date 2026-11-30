import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mja955j-z.css';
import '../../css/x/x_6spmb5u.css';
import '../../css/e/e4wbpf5oi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mja955j-z"/><path class="x_6spmb5u"/><path class="e4wbpf5oi"/><path class="mja955j-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-incoming-duotone"} {...others} />);
}

export default Component;
