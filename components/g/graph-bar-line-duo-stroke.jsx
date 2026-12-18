import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rfg9psbtb.css';
import '../../css/p/pf1pjsbkb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rfg9psbtb"/><path class="pf1pjsbkb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:graph-bar-line-duo-stroke"} {...others} />);
}

export default Component;
