import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/a/a8835xb0o.css';
import '../../css/j/j6mo9kb6d.css';
import '../../css/w/wix--abns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdfn3ibgu"/><path class="a8835xb0o"/><path class="j6mo9kb6d"/><path class="wix--abns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-add"} {...others} />);
}

export default Component;
