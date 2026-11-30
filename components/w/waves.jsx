import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/j8f5i-nit.css';
import '../../css/l/lr_4ilbyy.css';
import '../../css/o/o1l7vo3cg.css';
import '../../css/k/kgauuzvcu.css';
import '../../css/h/h7srk7-2d.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG7oYdWdEM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="j8f5i-nit"/></mask><mask id="SVGk7TkRb6i" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="lr_4ilbyy"/></mask></defs><g mask="url(#SVGk7TkRb6i)"><g mask="url(#SVG7oYdWdEM)"><path class="o1l7vo3cg"/></g></g><g mask="url(#SVGk7TkRb6i)"><path class="kgauuzvcu"/></g><path class="h7srk7-2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:waves"} {...others} />);
}

export default Component;
