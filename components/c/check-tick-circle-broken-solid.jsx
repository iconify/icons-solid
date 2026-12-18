import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rwfuhqbwn.css';
import '../../css/v/vlrowcc1f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rwfuhqbwn"/><path class="vlrowcc1f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:check-tick-circle-broken-solid"} {...others} />);
}

export default Component;
