import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rg_sqw5ym.css';
import '../../css/z/z8q31vwpm.css';
import '../../css/v/vc72gbcab.css';
import '../../css/f/fdbtzx36v.css';
import '../../css/v/vawkrqbva.css';
import '../../css/h/h1mc_5bfv.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGRuqWaeEh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rg_sqw5ym"/></mask><mask id="SVGiO7GZchg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="z8q31vwpm"/></mask></defs><g mask="url(#SVGiO7GZchg)"><g mask="url(#SVGRuqWaeEh)"><path class="vc72gbcab"/></g></g><g mask="url(#SVGiO7GZchg)"><path class="fdbtzx36v"/></g><path class="vawkrqbva"/><path class="h1mc_5bfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cactus"} {...others} />);
}

export default Component;
