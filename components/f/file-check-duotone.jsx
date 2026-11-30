import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d4mqugb5b.css';
import '../../css/f/f65r0inkw.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/o/on0vjcb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d4mqugb5b"/><path class="f65r0inkw"/><path class="boz1ay-3b"/><path class="on0vjcb_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-check-duotone"} {...others} />);
}

export default Component;
