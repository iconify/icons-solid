import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nwxn9x1yv.css';
import '../../css/y/yas3cjbhw.css';
import '../../css/c/ccgig7b-m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nwxn9x1yv"/><path class="yas3cjbhw"/><path class="ccgig7b-m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:tv-duo-stroke"} {...others} />);
}

export default Component;
