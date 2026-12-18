import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/x/x5jk2tb4u.css';
import '../../css/d/dg9erlbub.css';
import '../../css/i/i81qjabom.css';
import '../../css/n/n_j5ekbmw.css';
import '../../css/t/tikz50b6j.css';
import '../../css/v/vlr7hbxft.css';
import '../../css/m/m-cuv77kf.css';
import '../../css/m/mv904_bvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="x5jk2tb4u"/><path class="dg9erlbub"/><path class="i81qjabom"/><path class="n_j5ekbmw"/></g><path class="tikz50b6j"/><path class="vlr7hbxft"/><path class="m-cuv77kf"/><path class="mv904_bvg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-02-contrast"} {...others} />);
}

export default Component;
