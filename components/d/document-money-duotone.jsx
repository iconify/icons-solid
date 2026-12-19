import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/f/f4-bk3j1f.css';
import '../../css/x/x5uwl9uvn.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/r/rgbkorold.css';
import '../../css/m/mvle8-blq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="f4-bk3j1f"/><path class="x5uwl9uvn"/></g><path class="g7faa2bnd"/><path class="rgbkorold"/><path class="mvle8-blq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-money-duotone"} {...others} />);
}

export default Component;
