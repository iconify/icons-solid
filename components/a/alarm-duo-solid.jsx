import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pca9qnbxt.css';
import '../../css/a/am1rk0b6b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pca9qnbxt"/><path class="am1rk0b6b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:alarm-duo-solid"} {...others} />);
}

export default Component;
