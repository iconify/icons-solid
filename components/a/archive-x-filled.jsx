import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/guu0ykbun.css';
import '../../css/k/k_hjqybhr.css';
import '../../css/l/lnyikbc8p.css';
import '../../css/y/yngb8nd5z.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/c/cfdkj1bhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGgTzMgb9z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="guu0ykbun"/><path class="k_hjqybhr"/></mask><g mask="url(#SVGgTzMgb9z)"><path class="lnyikbc8p"/><path class="yngb8nd5z"/><path class="e_p-jesxv"/></g><path class="cfdkj1bhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:archive-x-filled"} {...others} />);
}

export default Component;
