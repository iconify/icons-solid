import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uhjfhlbho.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/o/o2dydi33t.css';
import '../../css/y/yb_psc08v.css';
import '../../css/f/f6xw9_02q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uhjfhlbho"/><path class="nyeqy1xus"/><path class="o2dydi33t"/><path class="yb_psc08v"/><path class="f6xw9_02q"/><path class="nyeqy1xus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:users-duotone"} {...others} />);
}

export default Component;
