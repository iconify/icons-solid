import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q90agxhii.css';
import '../../css/k/kdl7etbug.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q90agxhii"/><path class="kdl7etbug"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:telegram-contrast"} {...others} />);
}

export default Component;
