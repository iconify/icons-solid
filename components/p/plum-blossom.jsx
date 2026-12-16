import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d4b28p-zy.css';
import '../../css/r/r-vpihwjv.css';
import '../../css/b/b_y6u2zee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d4b28p-zy wm-k"/><path class="r-vpihwjv"/><circle class="b_y6u2zee wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:plum-blossom"} {...others} />);
}

export default Component;
