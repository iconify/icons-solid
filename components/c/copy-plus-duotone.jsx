import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/q/ql8iusbae.css';
import '../../css/o/owbv6xbdd.css';
import '../../css/z/zlf7r1kic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pn1hbltyw"/><path class="ql8iusbae"/><path class="owbv6xbdd"/><path class="pn1hbltyw"/><path class="zlf7r1kic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:copy-plus-duotone"} {...others} />);
}

export default Component;
