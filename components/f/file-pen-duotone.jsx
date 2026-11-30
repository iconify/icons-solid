import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mr62ibcbd.css';
import '../../css/v/vqo-pnx5v.css';
import '../../css/t/t_69hpuni.css';
import '../../css/b/boz1ay-3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mr62ibcbd"/><path class="vqo-pnx5v"/><path class="t_69hpuni"/><path class="boz1ay-3b"/><path class="vqo-pnx5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-pen-duotone"} {...others} />);
}

export default Component;
