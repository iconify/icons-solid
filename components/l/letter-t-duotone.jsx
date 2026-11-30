import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s5nimzbkn.css';
import '../../css/u/ucrz6ubjc.css';
import '../../css/e/ebfe2acus.css';
import '../../css/r/rdjfllbip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s5nimzbkn"/><path class="ucrz6ubjc"/><path class="ebfe2acus"/><path class="rdjfllbip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-t-duotone"} {...others} />);
}

export default Component;
