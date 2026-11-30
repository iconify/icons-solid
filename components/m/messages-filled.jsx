import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ybtk1mxab.css';
import '../../css/v/vm4_2sb9v.css';
import '../../css/x/xj9t5hb2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ybtk1mxab"/><path class="vm4_2sb9v"/><path class="xj9t5hb2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:messages-filled"} {...others} />);
}

export default Component;
