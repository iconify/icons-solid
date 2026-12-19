import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/es-on3ibn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="es-on3ibn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:car-door-glass-down-2"} {...others} />);
}

export default Component;
