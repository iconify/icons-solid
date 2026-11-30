import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/gvnhh4bsa.css';
import '../../css/n/n078zacqi.css';
import '../../css/v/vemr566xx.css';
import '../../css/g/g4vz06b3h.css';
import '../../css/p/prx_xsbdr.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGjTXvId1U" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gvnhh4bsa"/></mask></defs><g mask="url(#SVGjTXvId1U)"><path class="n078zacqi"/></g><path class="vemr566xx"/><path class="g4vz06b3h"/><path class="prx_xsbdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:radio"} {...others} />);
}

export default Component;
