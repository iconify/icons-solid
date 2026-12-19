import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qypexmbyv.css';
import '../../css/n/nz845-bfo.css';
import '../../css/m/mramiss7a.css';
import '../../css/v/v6mdj4b3w.css';
import '../../css/o/o0iobjbnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="qypexmbyv"/><path class="nz845-bfo"/><path class="mramiss7a"/><path class="v6mdj4b3w"/><path class="o0iobjbnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:map"} {...others} />);
}

export default Component;
