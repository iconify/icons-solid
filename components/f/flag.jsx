import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xmjjknf9x.css';
import '../../css/o/ocnrdk1pn.css';
import '../../css/s/sroas5b0v.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzW82AjRT" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xmjjknf9x"/></mask></defs><g mask="url(#SVGzW82AjRT)"><path class="ocnrdk1pn"/></g><path class="sroas5b0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:flag"} {...others} />);
}

export default Component;
