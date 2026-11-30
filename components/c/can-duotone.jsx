import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e96rkmbdh.css';
import '../../css/p/p645q68my.css';
import '../../css/a/avl7mkssj.css';
import '../../css/m/m-ykjcb4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e96rkmbdh"/><path class="p645q68my"/><path class="e96rkmbdh"/><path class="p645q68my"/><path class="avl7mkssj"/><path class="m-ykjcb4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:can-duotone"} {...others} />);
}

export default Component;
