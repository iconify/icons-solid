import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u_8kx_bzm.css';
import '../../css/k/kn-81i8pg.css';
import '../../css/w/w0dys0_sl.css';
import '../../css/z/z77zewv6g.css';
import '../../css/v/v7ly42b6b.css';
import '../../css/c/cyjaxsg7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u_8kx_bzm"/><path class="kn-81i8pg"/><path class="w0dys0_sl"/><path class="z77zewv6g"/><path class="v7ly42b6b"/><path class="cyjaxsg7q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:subscript-duotone"} {...others} />);
}

export default Component;
