import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dhdj1qb9o.css';
import '../../css/v/vdbs11b7b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dhdj1qb9o"/><path class="vdbs11b7b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bulb-on-contrast"} {...others} />);
}

export default Component;
