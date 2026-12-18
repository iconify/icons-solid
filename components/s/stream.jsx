import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ihtetgbui.css';
import '../../css/z/zmde40anv.css';
import '../../css/m/m1a_h-bns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ihtetgbui"/><path class="zmde40anv"/><path class="m1a_h-bns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:stream"} {...others} />);
}

export default Component;
