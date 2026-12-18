import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqkptpb9m.css';
import '../../css/y/y1e6vtowq.css';
import '../../css/u/ubzzsublg.css';
import '../../css/d/dof085bau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gqkptpb9m"/><path class="y1e6vtowq"/><path class="ubzzsublg"/><path class="dof085bau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:usb"} {...others} />);
}

export default Component;
