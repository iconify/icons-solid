import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uhjfhlbho.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/r/rv17trgti.css';
import '../../css/o/o2dydi33t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uhjfhlbho"/><path class="nyeqy1xus"/><path class="rv17trgti"/><path class="o2dydi33t"/><path class="nyeqy1xus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-check-duotone"} {...others} />);
}

export default Component;
