import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/d-v5tqwhc.css';
import '../../css/g/gowvn-b1r.css';
import '../../css/f/fvvcz45je.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGJgBfibmM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="d-v5tqwhc"/></mask></defs><g mask="url(#SVGJgBfibmM)"><path class="gowvn-b1r"/></g><path class="fvvcz45je"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:mouse"} {...others} />);
}

export default Component;
