import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jc24m-90g.css';
import '../../css/i/icnt8zbdv.css';
import '../../css/i/in1kdlb-p.css';
import '../../css/b/b4ur2pb2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jc24m-90g"/><path class="icnt8zbdv"/><path class="jc24m-90g"/><path class="in1kdlb-p"/><path class="icnt8zbdv"/><path class="b4ur2pb2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp-desk-duotone"} {...others} />);
}

export default Component;
