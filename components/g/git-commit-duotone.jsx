import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/n/nfc7eccyv.css';
import '../../css/v/v8rtp7bie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="l7tz4wtzp"/><path class="nfc7eccyv"/><path class="v8rtp7bie"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-commit-duotone"} {...others} />);
}

export default Component;
