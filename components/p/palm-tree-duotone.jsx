import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/mmg80obje.css';
import '../../css/h/h3fe97ber.css';
import '../../css/l/lun3tmvkx.css';
import '../../css/k/k2o7mkbwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="mmg80obje"/><path class="h3fe97ber"/><path class="lun3tmvkx"/><path class="k2o7mkbwh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:palm-tree-duotone"} {...others} />);
}

export default Component;
