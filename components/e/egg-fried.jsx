import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h7w35-bjz.css';
import '../../css/c/cyi920bxj.css';
import '../../css/b/b9eb1pb6v.css';
import '../../css/q/qu-f3bbkc.css';
import '../../css/x/xowf09bxv.css';
import '../../css/g/gtvoxohxq.css';
import '../../css/o/om8khxbyw.css';
import '../../css/v/vzaq90b0j.css';
import '../../css/q/qgjv0sw4k.css';
import '../../css/x/xq6djw-fg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h7w35-bjz wm-shadow"/><path class="cyi920bxj wm-shadow"/><path class="b9eb1pb6v"/><path class="qu-f3bbkc"/><path class="xowf09bxv"/><path class="gtvoxohxq"/><path class="om8khxbyw wm-shine"/><path class="vzaq90b0j wm-shine"/><path class="qgjv0sw4k"/><path class="xq6djw-fg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:egg-fried"} {...others} />);
}

export default Component;
