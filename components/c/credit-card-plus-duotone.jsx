import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kecvdoban.css';
import '../../css/p/pu_9kfu1u.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/o/ogms7d75c.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kecvdoban"/><path class="pu_9kfu1u"/><path class="vzs3zzbns"/><path class="ogms7d75c"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:credit-card-plus-duotone"} {...others} />);
}

export default Component;
