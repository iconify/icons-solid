import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ohz0j5bwm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ohz0j5bwm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:keycloak-logo"} {...others} />);
}

export default Component;
