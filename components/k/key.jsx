import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rajg0_5tt.css';
import '../../css/o/ozqty4bha.css';
import '../../css/y/ymlwexbmn.css';
import '../../css/n/n_1k6ubbz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGwx86gbqV" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rajg0_5tt"/></mask><mask id="SVGiJsRFblw" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ozqty4bha"/></mask></defs><g mask="url(#SVGiJsRFblw)"><g mask="url(#SVGwx86gbqV)"><path class="ymlwexbmn"/></g></g><path class="n_1k6ubbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:key"} {...others} />);
}

export default Component;
