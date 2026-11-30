import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zso5yhz7n.css';
import '../../css/i/iqagl5bfc.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/o/ogms7d75c.css';
import '../../css/f/fqc6w8b5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zso5yhz7n"/><path class="iqagl5bfc"/><path class="vzs3zzbns"/><path class="ogms7d75c"/><path class="fqc6w8b5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:credit-card-minus-duotone"} {...others} />);
}

export default Component;
