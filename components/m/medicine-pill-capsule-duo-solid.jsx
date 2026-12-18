import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wm59drl3j.css';
import '../../css/l/li5mo_b1s.css';
import '../../css/c/c31g7hpmu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm59drl3j"/><path class="li5mo_b1s"/><path class="c31g7hpmu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medicine-pill-capsule-duo-solid"} {...others} />);
}

export default Component;
