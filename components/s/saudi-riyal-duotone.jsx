import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdk1jebvt.css';
import '../../css/e/ejmr0jb9d.css';
import '../../css/n/nkx-e-b9c.css';
import '../../css/j/j039bv29v.css';
import '../../css/l/l7sjsobyq.css';
import '../../css/a/aqntzii0e.css';
import '../../css/c/c9qlw992n.css';
import '../../css/z/zpux6s2sr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vdk1jebvt"/><path class="ejmr0jb9d"/><path class="nkx-e-b9c"/><path class="j039bv29v"/><path class="l7sjsobyq"/><path class="aqntzii0e"/><path class="c9qlw992n"/><path class="zpux6s2sr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:saudi-riyal-duotone"} {...others} />);
}

export default Component;
