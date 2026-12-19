import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2wj_xbtz.css';
import '../../css/o/ogj_xfbcs.css';
import '../../css/w/wktl6jbdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d2wj_xbtz"/><path class="ogj_xfbcs"/><path class="wktl6jbdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-twotone"} {...others} />);
}

export default Component;
