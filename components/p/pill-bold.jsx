import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fng6irbns.css';
import '../../css/o/onx4f3eps.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k-us30byz.css';

const viewBox = {"width":24,"height":24};
const content = `<mask id="SVGr0jYZbwq" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="onx4f3eps"/></mask><g mask="url(#SVGr0jYZbwq)" class="ft5dv1b6b"><path class="k-us30byz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pill-bold"} {...others} />);
}

export default Component;
