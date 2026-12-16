import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/byzvoiqmb.css';
import '../../css/d/dsqfpjb4o.css';
import '../../css/w/wn432dric.css';
import '../../css/x/xgkp9c-vt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="byzvoiqmb wm-shadow"/><path class="dsqfpjb4o wm-shadow"/><path class="wn432dric"/><path class="xgkp9c-vt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:rabbit"} {...others} />);
}

export default Component;
