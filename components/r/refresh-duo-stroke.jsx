import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q2i84qv2i.css';
import '../../css/t/tk1fup_xs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q2i84qv2i"/><path class="tk1fup_xs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:refresh-duo-stroke"} {...others} />);
}

export default Component;
