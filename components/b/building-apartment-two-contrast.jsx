import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/loq915xua.css';
import '../../css/i/ishijgmaa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="loq915xua"/><path class="ishijgmaa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:building-apartment-two-contrast"} {...others} />);
}

export default Component;
