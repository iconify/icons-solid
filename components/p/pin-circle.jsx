import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/v9o_n3b4x.css';
import '../../css/x/xt_xm9b0z.css';
import '../../css/k/kfsk548kw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="v9o_n3b4x"/><path class="xt_xm9b0z"/><path class="kfsk548kw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pin-circle"} {...others} />);
}

export default Component;
