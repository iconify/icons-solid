import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/e1c76xnyy.css';
import '../../css/f/f5n5yu60k.css';
import '../../css/c/caldabbjd.css';
import '../../css/e/ed5kgda3n.css';
import '../../css/x/x6m02dq8t.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGKHRZ8zKT" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="e1c76xnyy"/></mask></defs><g mask="url(#SVGKHRZ8zKT)"><path class="f5n5yu60k"/></g><g mask="url(#SVGKHRZ8zKT)"><path class="caldabbjd"/></g><g mask="url(#SVGKHRZ8zKT)"><path class="ed5kgda3n"/></g><path class="x6m02dq8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:align-justify"} {...others} />);
}

export default Component;
