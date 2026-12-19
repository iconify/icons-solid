import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w35yin4ty.css';
import '../../css/d/dkjombb-g.css';
import '../../css/b/brkfqjbwm.css';
import '../../css/p/p0rc9fbyo.css';
import '../../css/j/jowq2db-l.css';
import '../../css/l/l50ys6e0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w35yin4ty"/><path class="dkjombb-g"/><path class="brkfqjbwm"/></g><path class="p0rc9fbyo"/><path class="jowq2db-l"/><path class="l50ys6e0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-company-logos-duotone"} {...others} />);
}

export default Component;
