import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fxgt72b1w.css';
import '../../css/x/xbpobiblg.css';
import '../../css/e/ex02seboz.css';
import '../../css/z/zug7d7c9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fxgt72b1w"/><path class="xbpobiblg"/></g><path class="ex02seboz"/><path class="zug7d7c9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-octagon-duotone"} {...others} />);
}

export default Component;
