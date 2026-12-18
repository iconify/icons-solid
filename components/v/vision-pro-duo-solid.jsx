import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/unvkn337p.css';
import '../../css/y/y58lsibug.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="unvkn337p"/><path class="y58lsibug"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:vision-pro-duo-solid"} {...others} />);
}

export default Component;
