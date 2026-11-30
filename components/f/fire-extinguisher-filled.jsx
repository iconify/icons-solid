import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/siq-g6ish.css';
import '../../css/i/i578l-ges.css';
import '../../css/f/fka117bcb.css';
import '../../css/j/jq04q4dsw.css';
import '../../css/l/lgpwkabnb.css';
import '../../css/c/c9_wa-bzd.css';
import '../../css/c/cbhkvd6hc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDqWHNeSf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="siq-g6ish"/></mask><g mask="url(#SVGDqWHNeSf)"><path class="i578l-ges"/><path class="fka117bcb"/></g><path class="jq04q4dsw"/><path class="lgpwkabnb"/><path class="c9_wa-bzd"/><path class="cbhkvd6hc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fire-extinguisher-filled"} {...others} />);
}

export default Component;
