import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hq_be8hjj.css';
import '../../css/b/bj4rz8bto.css';
import '../../css/z/zkvryqq6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hq_be8hjj"/><path class="bj4rz8bto"/><path class="zkvryqq6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:display-port-duotone"} {...others} />);
}

export default Component;
