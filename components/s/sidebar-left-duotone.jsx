import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/h/hdoi367pt.css';
import '../../css/i/id_7cyl2u.css';
import '../../css/g/gwzo1cc5g.css';
import '../../css/u/unyamxbta.css';
import '../../css/q/qujgc9kyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="hdoi367pt"/><path class="id_7cyl2u"/></g><path class="gwzo1cc5g"/><path class="unyamxbta"/><path class="qujgc9kyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-left-duotone"} {...others} />);
}

export default Component;
