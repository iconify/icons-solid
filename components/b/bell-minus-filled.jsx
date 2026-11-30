import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rskrj2b1c.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/g/gsl5knvuq.css';
import '../../css/x/xq_c1iq7m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rskrj2b1c"/><path class="cya2h9bxi"/><path class="gsl5knvuq"/><path class="xq_c1iq7m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bell-minus-filled"} {...others} />);
}

export default Component;
