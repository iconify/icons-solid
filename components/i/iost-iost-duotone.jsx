import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b6f3pkkga.css';
import '../../css/t/tg3r4msdq.css';
import '../../css/s/scuikkbdw.css';
import '../../css/f/fr6trtb-i.css';
import '../../css/h/hyhf5gb7z.css';
import '../../css/b/bqy6fdcdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b6f3pkkga"/><path class="tg3r4msdq"/></g><path class="scuikkbdw"/><path class="fr6trtb-i"/><path class="hyhf5gb7z"/><path class="bqy6fdcdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:iost-iost-duotone"} {...others} />);
}

export default Component;
