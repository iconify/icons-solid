import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lsov6efze.css';
import '../../css/q/qu7n0xkar.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lsov6efze"/><path class="qu7n0xkar"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:check-tick-square-broken-duo-stroke"} {...others} />);
}

export default Component;
