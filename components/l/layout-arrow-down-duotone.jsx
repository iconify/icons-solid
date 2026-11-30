import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/p/p3-ghccff.css';
import '../../css/u/u649he-6w.css';
import '../../css/c/cv7-avbhs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="t_v7y5b8c"/><path class="p3-ghccff"/><path class="u649he-6w"/><path class="cv7-avbhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-arrow-down-duotone"} {...others} />);
}

export default Component;
