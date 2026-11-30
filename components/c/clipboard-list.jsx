import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tsj11wbro.css';
import '../../css/h/h4iga2--k.css';
import '../../css/u/uxfiqgp8s.css';
import '../../css/b/b2xkwpb-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="tsj11wbro"/><path class="h4iga2--k"/><path class="uxfiqgp8s"/><path class="b2xkwpb-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-list"} {...others} />);
}

export default Component;
