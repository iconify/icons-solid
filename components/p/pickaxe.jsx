import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cmxbo4rhz.css';
import '../../css/w/w2qp_w9yy.css';
import '../../css/n/nupfib8st.css';
import '../../css/c/cbcm9dmpe.css';
import '../../css/a/a5x4lyb-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="cmxbo4rhz wm-shadow"/><path class="w2qp_w9yy wm-shadow"/><path class="nupfib8st"/><path class="cbcm9dmpe"/><path class="a5x4lyb-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:pickaxe"} {...others} />);
}

export default Component;
