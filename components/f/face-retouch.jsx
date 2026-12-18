import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/npxk3k1qt.css';
import '../../css/u/umfl2z9nq.css';
import '../../css/f/fisxc5btv.css';
import '../../css/x/xwc_ckbjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="npxk3k1qt"/><circle class="umfl2z9nq"/><circle class="fisxc5btv"/><path class="xwc_ckbjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:face-retouch"} {...others} />);
}

export default Component;
