import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/h7nr62b7m.css';
import '../../css/p/puktn4beb.css';
import '../../css/l/lm5yx3vrc.css';
import '../../css/t/twr1zlilr.css';
import '../../css/f/foqu-wbfo.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGN71gNdJa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="h7nr62b7m"/></mask><mask id="SVGmqbbzc6y" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="puktn4beb"/></mask></defs><g mask="url(#SVGmqbbzc6y)"><g mask="url(#SVGN71gNdJa)"><path class="lm5yx3vrc"/></g></g><path class="twr1zlilr"/><path class="foqu-wbfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:briefcase"} {...others} />);
}

export default Component;
