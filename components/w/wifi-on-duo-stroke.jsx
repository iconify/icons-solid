import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kwgd_ybjn.css';
import '../../css/r/r2h1qfpsk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kwgd_ybjn"/><path class="r2h1qfpsk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:wifi-on-duo-stroke"} {...others} />);
}

export default Component;
