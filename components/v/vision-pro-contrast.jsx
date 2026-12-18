import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cobqbgd5u.css';
import '../../css/s/senfi6bto.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cobqbgd5u"/><path class="senfi6bto"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:vision-pro-contrast"} {...others} />);
}

export default Component;
