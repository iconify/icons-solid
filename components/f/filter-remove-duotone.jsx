import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nudryc4gl.css';
import '../../css/g/gg8vlnblt.css';
import '../../css/b/b46eh9bqf.css';
import '../../css/j/jzqbpe9bl.css';
import '../../css/h/hc9xv011i.css';
import '../../css/g/gazxitbsu.css';
import '../../css/o/oqv79nb-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nudryc4gl"/><path class="gg8vlnblt"/></g><path class="b46eh9bqf"/><path class="jzqbpe9bl"/><path class="hc9xv011i"/><path class="gazxitbsu"/><path class="oqv79nb-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-remove-duotone"} {...others} />);
}

export default Component;
