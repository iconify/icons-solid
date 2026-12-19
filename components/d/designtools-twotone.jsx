import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/caog0qvka.css';
import '../../css/f/f-4pnsbju.css';
import '../../css/e/epg09ib1k.css';
import '../../css/k/kuq294vbq.css';
import '../../css/i/ivtp6weij.css';
import '../../css/c/ccffw4bkd.css';
import '../../css/z/z2zd1i5xv.css';
import '../../css/i/iaxa5h2ha.css';
import '../../css/m/mabwfnoxw.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="caog0qvka"><path class="f-4pnsbju"/><g class="epg09ib1k"><path class="kuq294vbq"/><path class="ivtp6weij"/></g><path class="ccffw4bkd"/><path class="z2zd1i5xv"/><path class="iaxa5h2ha"/><path class="mabwfnoxw"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:designtools-twotone"} {...others} />);
}

export default Component;
