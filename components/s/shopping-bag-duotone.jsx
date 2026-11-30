import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rmktywb5f.css';
import '../../css/k/kt63hcb8u.css';
import '../../css/f/fad3hp6nu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rmktywb5f"/><path class="kt63hcb8u"/><path class="fad3hp6nu"/><path class="rmktywb5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shopping-bag-duotone"} {...others} />);
}

export default Component;
