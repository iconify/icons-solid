import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3b1xccpd.css';
import '../../css/w/wm7i4wbqb.css';
import '../../css/a/a9bi9nfbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u3b1xccpd"/><path class="wm7i4wbqb"/><path class="a9bi9nfbc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:settings-twotone"} {...others} />);
}

export default Component;
