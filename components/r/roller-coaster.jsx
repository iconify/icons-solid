import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tf-8tkxxf.css';
import '../../css/c/c1aadcc6n.css';
import '../../css/x/xq1z9ibrt.css';
import '../../css/b/boi-2rb3m.css';
import '../../css/r/rsfss2g9k.css';
import '../../css/t/tj7sasbdf.css';
import '../../css/a/a68a2tbhp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tf-8tkxxf"/><path class="c1aadcc6n"/><path class="xq1z9ibrt"/><path class="boi-2rb3m"/><path class="rsfss2g9k"/><path class="tj7sasbdf"/><path class="a68a2tbhp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:roller-coaster"} {...others} />);
}

export default Component;
