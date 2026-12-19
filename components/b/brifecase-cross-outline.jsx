import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwu7o476y.css';
import '../../css/y/ygxjj-owj.css';
import '../../css/m/mbh-vqbwq.css';
import '../../css/b/bvh53lqgl.css';
import '../../css/a/aa0h738xe.css';
import '../../css/s/se_dn7box.css';
import '../../css/h/hz17_tlql.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kwu7o476y"/><path class="ygxjj-owj"/><path class="mbh-vqbwq"/><path class="bvh53lqgl"/><path class="aa0h738xe"/><path class="se_dn7box"/><path class="hz17_tlql"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-cross-outline"} {...others} />);
}

export default Component;
