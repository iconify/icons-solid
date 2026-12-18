import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/h/hkkexz_pk.css';
import '../../css/r/r2lahfq1c.css';
import '../../css/x/x5q6737at.css';
import '../../css/j/juetc673p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGf4pujccw" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="hkkexz_pk"/></mask></defs><g mask="url(#SVGf4pujccw)"><path class="r2lahfq1c"/></g><g mask="url(#SVGf4pujccw)"><path class="x5q6737at"/></g><path class="juetc673p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pencil-ruler"} {...others} />);
}

export default Component;
