import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jovuujbiw.css';
import '../../css/w/w78x0wbay.css';
import '../../css/f/f2o88e9nh.css';
import '../../css/u/uikq8zrux.css';
import '../../css/e/ec1auybei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jovuujbiw"/><path class="w78x0wbay"/><path class="f2o88e9nh"/><path class="uikq8zrux"/><path class="ec1auybei"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-connection-outline"} {...others} />);
}

export default Component;
