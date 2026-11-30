import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/enlczzbtu.css';
import '../../css/p/p-jz6ug4q.css';
import '../../css/c/cl257hber.css';
import '../../css/q/q57_urlgv.css';
import '../../css/s/spqpqwblb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="enlczzbtu"/><path class="p-jz6ug4q"/><path class="cl257hber"/><path class="p-jz6ug4q"/><path class="q57_urlgv"/><path class="spqpqwblb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-pen-duotone"} {...others} />);
}

export default Component;
