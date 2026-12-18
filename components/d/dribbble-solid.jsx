import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f5gsa4uzc.css';
import '../../css/i/iiprqwbhg.css';
import '../../css/r/rr9a_l9dp.css';
import '../../css/q/q3xlxvuol.css';
import '../../css/t/tbh0ufgaj.css';
import '../../css/v/vh2djnbkq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f5gsa4uzc"/><path class="iiprqwbhg"/><path class="rr9a_l9dp"/><path class="q3xlxvuol"/><path class="tbh0ufgaj"/><path class="vh2djnbkq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:dribbble-solid"} {...others} />);
}

export default Component;
