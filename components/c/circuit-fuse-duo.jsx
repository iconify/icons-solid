import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ki26v509w.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gt3qjab7j.css';
import '../../css/j/jilu9fbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ki26v509w secondary"/><g class="dt0cm9dhy primary"><path class="gt3qjab7j"/><path class="jilu9fbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circuit-fuse-duo"} {...others} />);
}

export default Component;
