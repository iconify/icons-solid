import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ap3yzubyb.css';
import '../../css/j/jwn4f8bbo.css';
import '../../css/z/zt7-mu0wl.css';
import '../../css/n/nnjt6sbyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ap3yzubyb"/><path class="jwn4f8bbo"/><path class="zt7-mu0wl"/><path class="ap3yzubyb"/><path class="jwn4f8bbo"/><path class="nnjt6sbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rocket-duotone"} {...others} />);
}

export default Component;
