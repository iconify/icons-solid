import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hcef16ban.css';
import '../../css/v/vnkw86bka.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hcef16ban"/><path class="vnkw86bka"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:keyboard-wireless-contrast"} {...others} />);
}

export default Component;
