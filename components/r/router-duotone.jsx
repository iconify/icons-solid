import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/i/iqo45icyk.css';
import '../../css/n/ng3pptk7t.css';
import '../../css/z/zrsj1cc7l.css';
import '../../css/f/fz021w6rm.css';
import '../../css/g/g474xzbms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="asi6h5wiw"/><path class="asi6h5wiw"/><path class="iqo45icyk"/><path class="ng3pptk7t"/><path class="zrsj1cc7l"/><path class="fz021w6rm"/><path class="g474xzbms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:router-duotone"} {...others} />);
}

export default Component;
