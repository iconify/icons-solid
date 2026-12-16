import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vxbzxrbzv.css';
import '../../css/j/jg2phknxd.css';
import '../../css/c/cd7ilpydv.css';
import '../../css/e/ej6gyqbig.css';
import '../../css/t/tcb1azdwy.css';
import '../../css/v/vebw2ebpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="vxbzxrbzv wm-shadow"/><path class="jg2phknxd"/><path class="cd7ilpydv"/><path class="ej6gyqbig"/><path class="tcb1azdwy wm-shine"/><path class="vebw2ebpb wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:arrow-big-down"} {...others} />);
}

export default Component;
