import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/hwf573-1v.css';
import '../../css/z/zix66fb7i.css';
import '../../css/w/w1lpoccej.css';
import '../../css/q/qrx12abwd.css';
import '../../css/e/e-3fufbxq.css';
import '../../css/c/cukfqmirb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="hwf573-1v"/><path class="zix66fb7i"/><path class="w1lpoccej"/><path class="qrx12abwd"/><path class="e-3fufbxq"/><path class="cukfqmirb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-pull-request-create-arrow-duotone"} {...others} />);
}

export default Component;
