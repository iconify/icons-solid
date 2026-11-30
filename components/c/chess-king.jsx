import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rhxot-bmq.css';
import '../../css/a/ahgypj1ua.css';
import '../../css/t/t4d5ww9jw.css';
import '../../css/v/vhh6ltb3c.css';
import '../../css/d/djucuwsjs.css';
import '../../css/y/yxf_gjb7t.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYTjQXBUi" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rhxot-bmq"/></mask><mask id="SVGdMKL5IqM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ahgypj1ua"/></mask></defs><g mask="url(#SVGdMKL5IqM)"><g mask="url(#SVGYTjQXBUi)"><path class="t4d5ww9jw"/></g></g><g mask="url(#SVGdMKL5IqM)"><path class="vhh6ltb3c"/></g><path class="djucuwsjs"/><path class="yxf_gjb7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:chess-king"} {...others} />);
}

export default Component;
