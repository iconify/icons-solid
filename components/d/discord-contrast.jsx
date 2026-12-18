import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n2f3htb5x.css';
import '../../css/e/enp-co3rd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n2f3htb5x"/><path class="enp-co3rd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:discord-contrast"} {...others} />);
}

export default Component;
