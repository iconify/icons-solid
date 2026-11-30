import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/o00l93qit.css';
import '../../css/v/vemr566xx.css';
import '../../css/n/nmex2eb5t.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGJYIQUb7B" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="o00l93qit"/></mask></defs><path class="vemr566xx"/><g mask="url(#SVGJYIQUb7B)"><path class="nmex2eb5t"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:clapperboard"} {...others} />);
}

export default Component;
